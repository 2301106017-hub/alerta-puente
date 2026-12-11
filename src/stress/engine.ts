import {
  ANNUAL_FUNDING,
  POA_ACTIVITIES,
  PoaActivity,
  formatMXN,
} from '../data/alertaPuente';
import {
  DEMAND_ACTIVITY_IDS,
  HORIZON_MONTHS,
  PROCUREMENT_PLAN,
  monthLabel,
  monthShortLabel,
} from './registry';
import {
  CutRecommendation,
  EnvelopeSummary,
  FlowSummary,
  LeverConfig,
  LeverImpact,
  MonthFlow,
  ShockConfig,
  ShockImpact,
  StressSimulationResult,
  TrafficLight,
} from './types';

const EPSILON = 0.005;
const ENVELOPE_YEARS = ANNUAL_FUNDING.map((funding) => funding.year);
const ACTIVITY_BY_ID = new Map(POA_ACTIVITIES.map((activity) => [activity.id, activity]));
const FUNDING_BY_YEAR = new Map<number, (typeof ANNUAL_FUNDING)[number]>(
  ANNUAL_FUNDING.map((funding) => [funding.year, funding]),
);

function finiteClamp(value: number, min: number, max: number): number {
  return Number.isFinite(value) ? Math.max(min, Math.min(max, value)) : min;
}

function cleanMoney(value: number): number {
  return Math.abs(value) < EPSILON ? 0 : value;
}

function emptyEnvelopeRecord(): Record<number, number> {
  return Object.fromEntries(ENVELOPE_YEARS.map((year) => [year, 0]));
}

function activityMonths(activity: PoaActivity): number[] {
  const yearOffset = (activity.year - 2026) * 12;
  const match = activity.period?.match(/M(\d+)\s*[–-]\s*M(\d+)/);
  if (!match) return Array.from({ length: 12 }, (_, index) => yearOffset + index);
  const start = finiteClamp(Number(match[1]) - 1, 0, 11);
  const end = finiteClamp(Number(match[2]) - 1, start, 11);
  return Array.from({ length: end - start + 1 }, (_, index) => yearOffset + start + index);
}

export function getActivityBaseMonthly(activity: PoaActivity): number[] {
  const monthly = Array.from({ length: HORIZON_MONTHS }, () => 0);
  const months = activityMonths(activity);
  const amount = activity.amount / months.length;
  months.forEach((month) => {
    monthly[month] += amount;
  });
  return monthly;
}

const ACTIVITY_BASE_MONTHLY = new Map(
  POA_ACTIVITIES.map((activity) => [activity.id, getActivityBaseMonthly(activity)]),
);

const BASE_EXPENSE_BY_ENVELOPE = (() => {
  const result = new Map<number, number[]>();
  ENVELOPE_YEARS.forEach((year) => {
    result.set(year, Array.from({ length: HORIZON_MONTHS }, () => 0));
  });
  POA_ACTIVITIES.forEach((activity) => {
    const monthly = ACTIVITY_BASE_MONTHLY.get(activity.id)!;
    const envelope = result.get(activity.year)!;
    monthly.forEach((amount, month) => {
      envelope[month] += amount;
    });
  });
  return result;
})();

export function sanitizeShock(shock: ShockConfig): ShockConfig {
  const startMonth = Math.round(finiteClamp(shock.startMonth, 0, HORIZON_MONTHS - 1));
  const durationMonths = Math.round(finiteClamp(shock.durationMonths, 1, HORIZON_MONTHS));

  if (shock.kind === 'time') {
    const year = FUNDING_BY_YEAR.has(Number(shock.targetId))
      ? Number(shock.targetId)
      : ANNUAL_FUNDING[0].year;
    return {
      ...shock,
      operation: 'income-delay',
      targetId: String(year),
      unit: 'months',
      value: Math.round(finiteClamp(shock.value, 0, HORIZON_MONTHS)),
      startMonth,
      durationMonths: Math.max(1, Math.round(finiteClamp(shock.value, 0, HORIZON_MONTHS))),
      permanent: false,
    };
  }

  if (shock.kind === 'demand') {
    return {
      ...shock,
      operation: 'demand-increase',
      targetId: 'demand-direct',
      unit: 'percent',
      value: finiteClamp(shock.value, 0, 500),
      startMonth,
      durationMonths,
      permanent: Boolean(shock.permanent),
    };
  }

  if (shock.kind === 'expense') {
    const activity = ACTIVITY_BY_ID.get(shock.targetId) ?? POA_ACTIVITIES[0];
    const extraordinary = shock.operation === 'extraordinary-expense';
    return {
      ...shock,
      operation: extraordinary ? 'extraordinary-expense' : 'expense-increase',
      targetId: activity.id,
      unit: extraordinary ? 'amount' : shock.unit === 'amount' ? 'amount' : 'percent',
      value:
        extraordinary || shock.unit === 'amount'
          ? finiteClamp(shock.value, 0, 10000000)
          : finiteClamp(shock.value, 0, 500),
      startMonth,
      durationMonths: extraordinary ? 1 : durationMonths,
      permanent: extraordinary ? false : Boolean(shock.permanent),
    };
  }

  const year = FUNDING_BY_YEAR.has(Number(shock.targetId))
    ? Number(shock.targetId)
    : ANNUAL_FUNDING[0].year;
  const funding = FUNDING_BY_YEAR.get(year)!;
  return {
    ...shock,
    kind: 'income',
    operation: 'income-reduction',
    targetId: String(year),
    unit: shock.unit === 'amount' ? 'amount' : 'percent',
    value:
      shock.unit === 'amount'
        ? finiteClamp(shock.value, 0, funding.amount)
        : finiteClamp(shock.value, 0, 100),
    startMonth,
    durationMonths,
    permanent: Boolean(shock.permanent),
  };
}

export function sanitizeLever(lever: LeverConfig): LeverConfig {
  const startMonth = Math.round(finiteClamp(lever.startMonth, 0, HORIZON_MONTHS - 1));
  if (lever.kind === 'activity-reduction') {
    const activity = ACTIVITY_BY_ID.get(lever.targetId) ?? POA_ACTIVITIES[0];
    return {
      ...lever,
      targetId: activity.id,
      enabled: Boolean(lever.enabled),
      percent: finiteClamp(lever.percent, 0, 100),
      startMonth,
    };
  }
  return { ...lever, enabled: Boolean(lever.enabled), percent: 0, startMonth };
}

function shockWindow(shock: ShockConfig): { start: number; end: number; months: number[] } {
  const start = shock.startMonth;
  const end = shock.permanent
    ? HORIZON_MONTHS - 1
    : Math.min(HORIZON_MONTHS - 1, start + shock.durationMonths - 1);
  return {
    start,
    end,
    months: Array.from({ length: Math.max(0, end - start + 1) }, (_, index) => start + index),
  };
}

function durationLabel(shock: ShockConfig): string {
  if (shock.operation === 'extraordinary-expense') return 'gasto único';
  if (shock.operation === 'income-delay') return `retraso de ${shock.value} mes(es)`;
  if (shock.permanent) return 'permanente hasta Dic 2028';
  return `${shock.durationMonths} mes(es)`;
}

export function describeShock(rawShock: ShockConfig): string {
  const shock = sanitizeShock(rawShock);
  if (shock.value <= 0) return 'Choque en cero, sin efecto';
  const from = monthLabel(shock.startMonth);
  const duration = durationLabel(shock);

  if (shock.kind === 'income') {
    const funding = FUNDING_BY_YEAR.get(Number(shock.targetId))!;
    const amount =
      shock.unit === 'percent'
        ? `${shock.value}% (${formatMXN((funding.amount * shock.value) / 100)})`
        : formatMXN(shock.value);
    return `Retener ${amount} de ${funding.funderShort} desde ${from}, ${duration}`;
  }
  if (shock.kind === 'time') {
    const funding = FUNDING_BY_YEAR.get(Number(shock.targetId))!;
    return `Retrasar ${shock.value} mes(es) la recepción de ${funding.funderShort}, desde ${from}`;
  }
  if (shock.kind === 'demand') {
    return `Demanda +${shock.value}% en ACT-05, ACT-11 y ACT-16 desde ${from}, ${duration}`;
  }
  const activity = ACTIVITY_BY_ID.get(shock.targetId)!;
  if (shock.operation === 'extraordinary-expense') {
    return `Gasto extraordinario de ${formatMXN(shock.value)} en ${activity.id} en ${from}`;
  }
  const amount = shock.unit === 'percent' ? `+${shock.value}%` : `+${formatMXN(shock.value)} total`;
  return `Gasto ${amount} en ${activity.id} desde ${from}, ${duration}`;
}

interface InternalFlow {
  incomeByEnvelope: Map<number, number[]>;
  expenseByEnvelope: Map<number, number[]>;
  unrestrictedIncome: number[];
  months: Array<{
    income: number;
    expense: number;
    balance: number;
    deficit: number;
    unrestrictedBalance: number;
    envelopeBalances: Record<number, number>;
    envelopeDeficits: Record<number, number>;
  }>;
  summary: FlowSummary;
  shockImpacts: ShockImpact[];
  leverImpacts: LeverImpact[];
  notes: string[];
  leverReleasedByActivity: Map<string, number>;
}

function summarize(
  months: InternalFlow['months'],
  totalIncome: number,
  totalExpense: number,
): FlowSummary {
  let peakGap = 0;
  let peakMonthIndex: number | null = null;
  let criticalMonthIndex: number | null = null;
  months.forEach((month, index) => {
    if (month.deficit > EPSILON && criticalMonthIndex === null) criticalMonthIndex = index;
    if (month.deficit > peakGap + EPSILON) {
      peakGap = month.deficit;
      peakMonthIndex = index;
    }
  });
  const closingGap = months[HORIZON_MONTHS - 1]?.deficit ?? 0;
  const trafficLight: TrafficLight =
    criticalMonthIndex === null ? 'green' : closingGap <= EPSILON ? 'yellow' : 'red';
  return {
    totalIncome: cleanMoney(totalIncome),
    totalExpense: cleanMoney(totalExpense),
    closingBalance: cleanMoney(months[HORIZON_MONTHS - 1]?.balance ?? 0),
    criticalMonthIndex,
    criticalMonthLabel:
      criticalMonthIndex === null ? 'Sin mes crítico' : monthLabel(criticalMonthIndex),
    peakGap: cleanMoney(peakGap),
    peakMonthIndex,
    peakMonthLabel: peakMonthIndex === null ? 'Sin brecha' : monthLabel(peakMonthIndex),
    closingGap: cleanMoney(closingGap),
    trafficLight,
  };
}

function simulateInternal(rawShocks: ShockConfig[], rawLevers: LeverConfig[]): InternalFlow {
  const shocks = rawShocks.map(sanitizeShock);
  const levers = rawLevers.map(sanitizeLever);
  const notes: string[] = [];

  const incomeByEnvelope = new Map<number, number[]>();
  const expenseByEnvelope = new Map<number, number[]>();
  ENVELOPE_YEARS.forEach((year) => {
    incomeByEnvelope.set(year, Array.from({ length: HORIZON_MONTHS }, () => 0));
    expenseByEnvelope.set(year, [...BASE_EXPENSE_BY_ENVELOPE.get(year)!]);
  });
  const unrestrictedIncome = Array.from({ length: HORIZON_MONTHS }, () => 0);
  const shockMagnitude = new Map<string, number>();
  const shockNotes = new Map<string, string>();

  // Recepciones base y retrasos. Un retraso cuenta desde el mes posterior
  // entre la recepción programada y el mes elegido para que empiece.
  const receiptMonthByYear = new Map<number, number>();
  ANNUAL_FUNDING.forEach((funding) => {
    let receiptMonth = (funding.year - 2026) * 12;
    shocks
      .filter(
        (shock) =>
          shock.kind === 'time' && Number(shock.targetId) === funding.year && shock.value > 0,
      )
      .sort((a, b) => a.startMonth - b.startMonth)
      .forEach((shock) => {
        receiptMonth = Math.max(receiptMonth, shock.startMonth) + shock.value;
        shockMagnitude.set(shock.id, shock.value);
        if (receiptMonth >= HORIZON_MONTHS) {
          shockNotes.set(
            shock.id,
            'La recepción sale del horizonte: no llega dentro de Ene 2026–Dic 2028.',
          );
        }
      });
    receiptMonthByYear.set(funding.year, receiptMonth);
    if (receiptMonth < HORIZON_MONTHS) {
      incomeByEnvelope.get(funding.year)![receiptMonth] += funding.amount;
    } else if (
      shocks.some(
        (shock) =>
          shock.kind === 'time' && Number(shock.targetId) === funding.year && shock.value > 0,
      )
    ) {
      notes.push(
        `${funding.funderShort}: la recepción modelada queda fuera del horizonte y no entra en el flujo 2026–2028.`,
      );
    }
  });

  // Reducciones de ingreso: retención durante la ventana y liberación al mes
  // siguiente si es temporal. La retención acumulada nunca supera el monto
  // confirmado del financiador.
  ANNUAL_FUNDING.forEach((funding) => {
    const receiptMonth = receiptMonthByYear.get(funding.year)!;
    const reductions = shocks
      .filter(
        (shock) =>
          shock.kind === 'income' && Number(shock.targetId) === funding.year && shock.value > 0,
      )
      .map((shock) => {
        const window = shockWindow(shock);
        const requested =
          shock.unit === 'percent' ? (funding.amount * shock.value) / 100 : shock.value;
        const withholdMonth = Math.max(shock.startMonth, receiptMonth);
        return { shock, window, requested, withholdMonth };
      })
      .filter((item) => {
        const hasEffect =
          item.withholdMonth < HORIZON_MONTHS &&
          (item.shock.permanent || item.withholdMonth <= item.window.end);
        if (!hasEffect) {
          shockMagnitude.set(item.shock.id, 0);
          shockNotes.set(
            item.shock.id,
            'Sin efecto en el horizonte: la ventana termina antes de la recepción modelada o esta queda fuera del horizonte.',
          );
        }
        return hasEffect;
      })
      .sort((a, b) => a.withholdMonth - b.withholdMonth);

    let currentlyWithheld = 0;
    const releases = new Map<number, number>();
    for (let month = 0; month < HORIZON_MONTHS; month += 1) {
      const released = releases.get(month) ?? 0;
      if (released > 0) currentlyWithheld = Math.max(0, currentlyWithheld - released);
      reductions
        .filter((item) => item.withholdMonth === month)
        .forEach((item) => {
          const allowed = Math.min(item.requested, Math.max(0, funding.amount - currentlyWithheld));
          currentlyWithheld += allowed;
          incomeByEnvelope.get(funding.year)![month] -= allowed;
          shockMagnitude.set(item.shock.id, allowed);
          if (!item.shock.permanent) {
            const releaseMonth = item.window.end + 1;
            if (releaseMonth < HORIZON_MONTHS) {
              incomeByEnvelope.get(funding.year)![releaseMonth] += allowed;
              releases.set(releaseMonth, (releases.get(releaseMonth) ?? 0) + allowed);
            } else {
              shockNotes.set(
                item.shock.id,
                'La liberación quedaría después de Dic 2028, fuera del horizonte.',
              );
            }
          }
          if (allowed + EPSILON < item.requested) {
            shockNotes.set(
              item.shock.id,
              'La retención se limitó para no superar el monto confirmado del financiador.',
            );
          }
        });
    }
  });

  // Choques de gasto y demanda: siempre cargan al sobre del año de la actividad.
  shocks.forEach((shock) => {
    if (shock.value <= 0 || shock.kind === 'income' || shock.kind === 'time') return;
    const window = shockWindow(shock);
    let extraTotal = 0;

    if (shock.kind === 'demand') {
      DEMAND_ACTIVITY_IDS.forEach((activityId) => {
        const activity = ACTIVITY_BY_ID.get(activityId)!;
        const baseMonthly = ACTIVITY_BASE_MONTHLY.get(activityId)!;
        window.months.forEach((month) => {
          const extra = (baseMonthly[month] * shock.value) / 100;
          expenseByEnvelope.get(activity.year)![month] += extra;
          extraTotal += extra;
        });
      });
    } else {
      const activity = ACTIVITY_BY_ID.get(shock.targetId)!;
      const baseMonthly = ACTIVITY_BASE_MONTHLY.get(activity.id)!;
      if (shock.operation === 'extraordinary-expense') {
        expenseByEnvelope.get(activity.year)![shock.startMonth] += shock.value;
        extraTotal = shock.value;
      } else if (shock.unit === 'percent') {
        window.months.forEach((month) => {
          const extra = (baseMonthly[month] * shock.value) / 100;
          expenseByEnvelope.get(activity.year)![month] += extra;
          extraTotal += extra;
        });
      } else {
        const monthlyExtra = window.months.length > 0 ? shock.value / window.months.length : 0;
        window.months.forEach((month) => {
          expenseByEnvelope.get(activity.year)![month] += monthlyExtra;
          extraTotal += monthlyExtra;
        });
      }
    }
    shockMagnitude.set(shock.id, extraTotal);
    if (extraTotal <= EPSILON) {
      shockNotes.set(
        shock.id,
        'Sin gasto extra en la ventana elegida porque la actividad no tiene gasto base en esos meses.',
      );
    }
  });

  // Palancas. Las de procuración previstas en el plan solo cuentan una vez.
  const leverImpacts: LeverImpact[] = [];
  const leverReleasedByActivity = new Map<string, number>();
  const activityLevers = levers.filter(
    (lever) => lever.kind === 'activity-reduction' && lever.enabled,
  );
  const activityLeverTotals = new Map<
    string,
    { amount: number; firstMonthIndex: number | null }
  >();

  POA_ACTIVITIES.forEach((activity) => {
    const relevant = activityLevers.filter((lever) => lever.targetId === activity.id);
    if (relevant.length === 0) return;
    const baseMonthly = ACTIVITY_BASE_MONTHLY.get(activity.id)!;
    const remainingFraction = Array.from({ length: HORIZON_MONTHS }, () => 1);
    relevant.forEach((lever) => {
      let amount = 0;
      let firstMonthIndex: number | null = null;
      for (let month = lever.startMonth; month < HORIZON_MONTHS; month += 1) {
        const actualFraction = Math.min(lever.percent / 100, remainingFraction[month]);
        const released = baseMonthly[month] * actualFraction;
        if (released > EPSILON && firstMonthIndex === null) firstMonthIndex = month;
        remainingFraction[month] -= actualFraction;
        expenseByEnvelope.get(activity.year)![month] -= released;
        amount += released;
      }
      activityLeverTotals.set(lever.id, { amount, firstMonthIndex });
      leverReleasedByActivity.set(
        activity.id,
        (leverReleasedByActivity.get(activity.id) ?? 0) + amount,
      );
    });
  });

  const seenProcurement = new Set<string>();
  levers.forEach((lever) => {
    if (!lever.enabled) {
      const activity =
        lever.kind === 'activity-reduction' ? ACTIVITY_BY_ID.get(lever.targetId)! : null;
      leverImpacts.push({
        id: lever.id,
        kind: lever.kind,
        active: false,
        title:
          lever.kind === 'activity-reduction'
            ? `${lever.percent >= 100 ? 'Pausar' : 'Reducir'} ${activity!.id} · ${activity!.name}`
            : lever.kind === 'ford-extension'
              ? 'Acelerar extensión Ford'
              : 'Acelerar donantes individuales',
        amount: 0,
        firstMonthIndex: null,
        firstMonthLabel: 'Palanca apagada',
        cost:
          lever.kind === 'activity-reduction'
            ? `Al activarla se ${lever.percent >= 100 ? 'pausa' : `reduce ${lever.percent}%`} ${activity!.id} ${activity!.name} desde ${monthLabel(lever.startMonth)}.`
            : lever.kind === 'ford-extension'
              ? 'Previsto en el plan · supuesto a validar: requiere negociación con Ford Foundation y deja de cubrir la brecha 2028 para la que estaba previsto.'
              : 'Previsto en el plan · supuesto a validar: entrevistas piloto y montos aún sin definir; deja de cubrir parte de la brecha 2028.',
        note: 'Palanca apagada: no libera ni consigue dinero hasta activarla.',
      });
      return;
    }
    if (lever.kind === 'activity-reduction') {
      const activity = ACTIVITY_BY_ID.get(lever.targetId)!;
      const total = activityLeverTotals.get(lever.id) ?? { amount: 0, firstMonthIndex: null };
      leverImpacts.push({
        id: lever.id,
        kind: lever.kind,
        active: lever.percent > 0 && total.amount > EPSILON,
        title: `${lever.percent >= 100 ? 'Pausar' : 'Reducir'} ${activity.id} · ${activity.name}`,
        amount: cleanMoney(total.amount),
        firstMonthIndex: total.firstMonthIndex,
        firstMonthLabel:
          total.firstMonthIndex === null ? 'Sin liberación' : monthLabel(total.firstMonthIndex),
        cost: `Se ${lever.percent >= 100 ? 'pausa' : `reduce ${lever.percent}%`} ${activity.id} ${activity.name} (${formatMXN(activity.amount)}${activity.period ? `, ${activity.period} de ${activity.year}` : `, ${activity.year}`}) desde ${monthLabel(lever.startMonth)}.`,
        note:
          lever.percent > 0 && total.amount <= EPSILON
            ? 'No libera dinero desde el mes elegido porque la actividad ya no tiene gasto base restante o ya estaba pausada por otra palanca.'
            : undefined,
      });
      return;
    }

    if (seenProcurement.has(lever.kind)) {
      leverImpacts.push({
        id: lever.id,
        kind: lever.kind,
        active: false,
        title:
          lever.kind === 'ford-extension'
            ? 'Acelerar extensión Ford'
            : 'Acelerar donantes individuales',
        amount: 0,
        firstMonthIndex: null,
        firstMonthLabel: 'No se duplica',
        cost: 'Esta palanca ya está activa una vez; no se cuenta dos veces el mismo dinero previsto.',
      });
      return;
    }
    seenProcurement.add(lever.kind);

    if (lever.kind === 'ford-extension') {
      const arrivalMonth = lever.startMonth + PROCUREMENT_PLAN.fordProcurementMonths;
      const amount = arrivalMonth < HORIZON_MONTHS ? PROCUREMENT_PLAN.fordExtension : 0;
      if (arrivalMonth < HORIZON_MONTHS) unrestrictedIncome[arrivalMonth] += amount;
      leverImpacts.push({
        id: lever.id,
        kind: lever.kind,
        active: amount > 0,
        title: 'Acelerar extensión Ford',
        amount,
        firstMonthIndex: arrivalMonth < HORIZON_MONTHS ? arrivalMonth : null,
        firstMonthLabel:
          arrivalMonth < HORIZON_MONTHS ? monthLabel(arrivalMonth) : 'Fuera del horizonte',
        cost: `Previsto en el plan · supuesto a validar: requiere negociación con Ford Foundation y deja de cubrir la brecha 2028 para la que estaba previsto. Gestión desde ${monthLabel(lever.startMonth)}; procuración supuesta de ${PROCUREMENT_PLAN.fordProcurementMonths} meses.`,
        note:
          arrivalMonth >= HORIZON_MONTHS
            ? 'Con ese mes de arranque, el dinero llegaría después de Dic 2028 y no ayuda dentro del horizonte.'
            : undefined,
      });
      return;
    }

    const firstArrival = lever.startMonth + PROCUREMENT_PLAN.individualProcurementMonths;
    const installment = PROCUREMENT_PLAN.individualDonors / PROCUREMENT_PLAN.individualInstallments;
    let amount = 0;
    let firstMonthIndex: number | null = null;
    for (let index = 0; index < PROCUREMENT_PLAN.individualInstallments; index += 1) {
      const month = firstArrival + index;
      if (month < HORIZON_MONTHS) {
        unrestrictedIncome[month] += installment;
        amount += installment;
        if (firstMonthIndex === null) firstMonthIndex = month;
      }
    }
    leverImpacts.push({
      id: lever.id,
      kind: lever.kind,
      active: amount > EPSILON,
      title: 'Acelerar donantes individuales',
      amount: cleanMoney(amount),
      firstMonthIndex,
      firstMonthLabel: firstMonthIndex === null ? 'Fuera del horizonte' : monthLabel(firstMonthIndex),
      cost: `Previsto en el plan · supuesto a validar: entrevistas piloto y montos aún sin definir; deja de cubrir parte de la brecha 2028. Gestión desde ${monthLabel(lever.startMonth)}; ${PROCUREMENT_PLAN.individualProcurementMonths} meses de procuración y ${PROCUREMENT_PLAN.individualInstallments} mensualidades iguales.`,
      note:
        amount + EPSILON < PROCUREMENT_PLAN.individualDonors
          ? 'Solo entra dentro del horizonte la parte de las mensualidades que cae hasta Dic 2028.'
          : undefined,
    });
  });

  const envelopeBalances = emptyEnvelopeRecord();
  let unrestrictedBalance = 0;
  let totalIncome = 0;
  let totalExpense = 0;
  const months: InternalFlow['months'] = [];

  for (let month = 0; month < HORIZON_MONTHS; month += 1) {
    let income = unrestrictedIncome[month];
    let expense = 0;
    ENVELOPE_YEARS.forEach((year) => {
      const envelopeIncome = incomeByEnvelope.get(year)![month];
      const envelopeExpense = Math.max(0, expenseByEnvelope.get(year)![month]);
      expenseByEnvelope.get(year)![month] = envelopeExpense;
      income += envelopeIncome;
      expense += envelopeExpense;
      envelopeBalances[year] += envelopeIncome - envelopeExpense;
    });
    unrestrictedBalance += unrestrictedIncome[month];

    // El dinero no restringido cubre déficits en orden de sobre más antiguo.
    ENVELOPE_YEARS.forEach((year) => {
      if (envelopeBalances[year] < -EPSILON && unrestrictedBalance > EPSILON) {
        const transfer = Math.min(-envelopeBalances[year], unrestrictedBalance);
        envelopeBalances[year] += transfer;
        unrestrictedBalance -= transfer;
      }
    });

    const envelopeDeficits = emptyEnvelopeRecord();
    ENVELOPE_YEARS.forEach((year) => {
      envelopeDeficits[year] = cleanMoney(Math.max(0, -envelopeBalances[year]));
      envelopeBalances[year] = cleanMoney(envelopeBalances[year]);
    });
    const deficit = Object.values(envelopeDeficits).reduce((sum, value) => sum + value, 0);
    const balance =
      Object.values(envelopeBalances).reduce((sum, value) => sum + value, 0) +
      unrestrictedBalance;
    totalIncome += income;
    totalExpense += expense;
    months.push({
      income: cleanMoney(income),
      expense: cleanMoney(expense),
      balance: cleanMoney(balance),
      deficit: cleanMoney(deficit),
      unrestrictedBalance: cleanMoney(unrestrictedBalance),
      envelopeBalances: { ...envelopeBalances },
      envelopeDeficits,
    });
  }

  const shockImpacts: ShockImpact[] = shocks.map((shock) => {
    const magnitude = shockMagnitude.get(shock.id) ?? 0;
    return {
      id: shock.id,
      active: shock.value > 0 && magnitude > EPSILON,
      description: describeShock(shock),
      magnitude: cleanMoney(magnitude),
      magnitudeLabel:
        shock.kind === 'time'
          ? `${magnitude} mes(es) de retraso`
          : shock.kind === 'income'
            ? `${formatMXN(magnitude)} retenido`
            : `${formatMXN(magnitude)} de gasto extra`,
      note: shockNotes.get(shock.id),
    };
  });

  return {
    incomeByEnvelope,
    expenseByEnvelope,
    unrestrictedIncome,
    months,
    summary: summarize(months, totalIncome, totalExpense),
    shockImpacts,
    leverImpacts,
    notes,
    leverReleasedByActivity,
  };
}

export function simulateStress(
  shocks: ShockConfig[],
  levers: LeverConfig[],
): StressSimulationResult {
  const baselineInternal = simulateInternal([], []);
  const scenarioInternal = simulateInternal(shocks, levers);
  const baseline = baselineInternal.summary;
  const scenario = scenarioInternal.summary;

  const months: MonthFlow[] = scenarioInternal.months.map((month, monthIndex) => {
    const base = baselineInternal.months[monthIndex];
    return {
      monthIndex,
      label: monthLabel(monthIndex),
      shortLabel: monthShortLabel(monthIndex),
      baseIncome: base.income,
      baseExpense: base.expense,
      baseBalance: base.balance,
      baseDeficit: base.deficit,
      income: month.income,
      expense: month.expense,
      balance: month.balance,
      deficit: month.deficit,
      unrestrictedBalance: month.unrestrictedBalance,
      envelopeBalances: month.envelopeBalances,
      envelopeDeficits: month.envelopeDeficits,
    };
  });

  const envelopes: EnvelopeSummary[] = ANNUAL_FUNDING.map((funding) => {
    const baseIncome = baselineInternal.incomeByEnvelope
      .get(funding.year)!
      .reduce((sum, value) => sum + value, 0);
    const scenarioIncome = scenarioInternal.incomeByEnvelope
      .get(funding.year)!
      .reduce((sum, value) => sum + value, 0);
    const baseExpense = baselineInternal.expenseByEnvelope
      .get(funding.year)!
      .reduce((sum, value) => sum + value, 0);
    const scenarioExpense = scenarioInternal.expenseByEnvelope
      .get(funding.year)!
      .reduce((sum, value) => sum + value, 0);
    let peakDeficit = 0;
    let criticalMonthIndex: number | null = null;
    months.forEach((month) => {
      const deficit = month.envelopeDeficits[funding.year] ?? 0;
      if (deficit > EPSILON && criticalMonthIndex === null) {
        criticalMonthIndex = month.monthIndex;
      }
      peakDeficit = Math.max(peakDeficit, deficit);
    });
    return {
      year: funding.year,
      funder: funding.funder,
      funderShort: funding.funderShort,
      confirmed: funding.amount,
      receivedToday: funding.received,
      baseIncome: cleanMoney(baseIncome),
      scenarioIncome: cleanMoney(scenarioIncome),
      baseExpense: cleanMoney(baseExpense),
      scenarioExpense: cleanMoney(scenarioExpense),
      closingBalance: months[HORIZON_MONTHS - 1].envelopeBalances[funding.year] ?? 0,
      peakDeficit: cleanMoney(peakDeficit),
      criticalMonthIndex,
      criticalMonthLabel:
        criticalMonthIndex === null ? 'Sin mes crítico' : monthLabel(criticalMonthIndex),
    };
  });

  const affected = new Set<number>();
  if (scenario.peakMonthIndex !== null) {
    const peakMonth = months[scenario.peakMonthIndex];
    ENVELOPE_YEARS.forEach((year) => {
      if ((peakMonth.envelopeDeficits[year] ?? 0) > EPSILON) affected.add(year);
    });
  }
  const closingMonth = months[HORIZON_MONTHS - 1];
  ENVELOPE_YEARS.forEach((year) => {
    if ((closingMonth.envelopeDeficits[year] ?? 0) > EPSILON) affected.add(year);
  });
  const affectedEnvelopeYears = [...affected].sort((a, b) => a - b);
  const timingOnly = scenario.peakGap > EPSILON && scenario.closingGap <= EPSILON;
  const cutTarget = timingOnly ? 0 : scenario.peakGap;
  const cuts: CutRecommendation[] = [];
  let accumulated = 0;

  if (cutTarget > EPSILON) {
    const candidates = POA_ACTIVITIES.filter((activity) =>
      affectedEnvelopeYears.includes(activity.year),
    )
      .map((activity) => {
        const released = scenarioInternal.leverReleasedByActivity.get(activity.id) ?? 0;
        return {
          activity,
          remainingAmount: Math.max(0, activity.amount - released),
        };
      })
      .filter((candidate) => candidate.remainingAmount > EPSILON)
      .sort((a, b) => {
        if (b.activity.priority !== a.activity.priority) {
          return b.activity.priority - a.activity.priority;
        }
        if (Math.abs(b.remainingAmount - a.remainingAmount) > EPSILON) {
          return b.remainingAmount - a.remainingAmount;
        }
        return a.activity.id.localeCompare(b.activity.id);
      });

    candidates.forEach(({ activity, remainingAmount }) => {
      if (accumulated >= cutTarget - EPSILON) return;
      const cutAmount = Math.min(remainingAmount, cutTarget - accumulated);
      accumulated += cutAmount;
      cuts.push({
        activityId: activity.id,
        activityName: activity.name,
        year: activity.year,
        priority: activity.priority,
        originalAmount: activity.amount,
        remainingAmount: cleanMoney(remainingAmount),
        cutAmount: cleanMoney(cutAmount),
        cutPercentOfActivity: (cutAmount / activity.amount) * 100,
        accumulated: cleanMoney(accumulated),
        status: cutAmount >= remainingAmount - EPSILON ? 'sin financiamiento' : 'reducida',
      });
    });
  }

  return {
    months,
    baseline,
    scenario,
    envelopes,
    affectedEnvelopeYears,
    cuts,
    cutTarget: cleanMoney(cutTarget),
    uncoveredGap: cleanMoney(Math.max(0, cutTarget - accumulated)),
    timingOnly,
    shockImpacts: scenarioInternal.shockImpacts,
    leverImpacts: scenarioInternal.leverImpacts,
    notes: scenarioInternal.notes,
  };
}

/** Alias descriptivo para importar el motor desde pruebas o la consola. */
export const runConfigurableStressSimulation = simulateStress;

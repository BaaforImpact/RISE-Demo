
"use client";

const equipmentHealth = [
  {
    label: "Healthy",
    count: 142,
    percentage: 76.3,
    color: "bg-success-500",
    textColor: "text-success-600 dark:text-success-400",
  },
  {
    label: "Maintenance Due",
    count: 38,
    percentage: 20.4,
    color: "bg-warning-500",
    textColor: "text-warning-600 dark:text-warning-400",
  },
  {
    label: "Critical",
    count: 6,
    percentage: 3.3,
    color: "bg-error-500",
    textColor: "text-error-600 dark:text-error-400",
  },
];

export default function DemographicCard() {
  const totalEquipment = equipmentHealth.reduce(
    (total, item) => total + item.count,
    0,
  );

  return (
    <div className="h-full rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 dark:border-gray-800 dark:bg-white/3">
      <div>
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
          Equipment Health
        </h3>

        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Current condition of registered industrial equipment.
        </p>
      </div>

      <div className="my-8">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Total Equipment
            </p>

            <h2 className="mt-2 text-3xl font-bold text-gray-800 dark:text-white/90">
              {totalEquipment}
            </h2>
          </div>

          <span className="rounded-full bg-success-50 px-3 py-1 text-xs font-medium text-success-600 dark:bg-success-500/15 dark:text-success-400">
            Live Overview
          </span>
        </div>

        <div className="mt-6 flex h-4 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
          {equipmentHealth.map((item) => (
            <div
              key={item.label}
              className={`${item.color} h-full`}
              style={{ width: `${item.percentage}%` }}
              title={`${item.label}: ${item.count}`}
            />
          ))}
        </div>
      </div>

      <div className="space-y-5">
        {equipmentHealth.map((item) => (
          <div key={item.label}>
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className={`h-3 w-3 rounded-full ${item.color}`} />

                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {item.label}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-gray-800 dark:text-white/90">
                  {item.count}
                </span>

                <span className={`w-12 text-right text-xs font-medium ${item.textColor}`}>
                  {item.percentage}%
                </span>
              </div>
            </div>

            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
              <div
                className={`${item.color} h-full rounded-full`}
                style={{ width: `${item.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-7 rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-900">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-800 dark:text-white/90">
              Attention Required
            </p>

            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              Equipment requiring maintenance or inspection.
            </p>
          </div>

          <span className="text-xl font-bold text-error-500">44</span>
        </div>
      </div>
    </div>
  );
}

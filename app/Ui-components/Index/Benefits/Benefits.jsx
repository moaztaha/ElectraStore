"use client";

export default function Benefits() {
  const benefits = [
    {
      id: 1,
      title: "Free Delivery",
      desc: "Free shipping over $100",
      icon: "bi-truck",
    },
    {
      id: 2,
      title: "Free Return",
      desc: "Free return over $100",
      icon: "bi-arrow-left-right",
    },
    {
      id: 3,
      title: "Customer Support",
      desc: "Friendly 24/7 support",
      icon: "bi-headset",
    },
    {
      id: 4,
      title: "Money Back",
      desc: "Quality checked by team",
      icon: "bi-shield-check",
    },
  ];

  return (
    <div className="px-[8%] lg:px-[12%] py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {benefits.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 px-5 py-6 bg-[var(--light-color)] rounded-2xl hover:bg-white border border-transparent hover:border-[var(--prim-color)] hover:shadow-lg transition-all duration-300">
            <div className="bg-[var(--prim-color)] text-white w-14 h-14 rounded-full flex items-center justify-center shrink-0">
              <i className={`bi ${item.icon} text-2xl`}></i>
            </div>

            <div className="flex flex-col">
              <h3 className="Unbounded text-lg font-bold text-gray-900 leading-tight mb-1">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600 font-medium">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

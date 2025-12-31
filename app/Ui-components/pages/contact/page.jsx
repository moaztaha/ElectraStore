import React from "react";
import Benefits from "../../Index/Benefits/Benefits";

export default function Contact() {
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
    <>
      <div className="px-[8%] lg:px-[12%] py-10">
        <div className="flex flex-col lg:flex-row justify-between gap-4">
          <div className="w-full lg:w-1/1 gap-3 border border-gray-300 rounded-lg px-5 py-8 hover:border-[var(--prim-color)] transition-all duration-300 cursor-pointer">
            <h2 className="Unbounded text-2xl mb-10 ">Make Custom Request</h2>
            <div className="flex flex-col lg:flex-row items-center justify-between gap-3">
              <div className="flex flex-col mb-5 w-full">
                <label className="Unbounded mb-2">Full Name</label>
                <input
                  type="text"
                  placeholder="First Name"
                  className="rounded p-3 border border-gray-300 focus:outline-none focus:border-[(var--prim-color)] "
                />
              </div>
              <div className="flex flex-col mb-5 w-full">
                <label className="Unbounded mb-2">Email Address</label>
                <input
                  type="text"
                  placeholder="Email Address"
                  className="rounded p-3 border border-gray-300 focus:outline-none focus:border-[(var--prim-color)] "
                />
              </div>
            </div>
            <div className="flex flex-col lg:flex-row items-center justify-between gap-3">
              <div className="flex flex-col mb-5 w-full">
                <label className="Unbounded mb-2">Phone Number</label>
                <input
                  type="text"
                  placeholder="Subject"
                  className="rounded p-3 border border-gray-300 focus:outline-none focus:border-[(var--prim-color)] "
                />
              </div>
              <div className="flex flex-col mb-5 w-full">
                <label className="Unbounded mb-2">Subject</label>
                <input
                  type="text"
                  placeholder="Email Address"
                  className="rounded p-3 border border-gray-300 focus:outline-none focus:border-[(var--prim-color)] "
                />
              </div>
            </div>
            <div className="w-full flex flex-col mb-5">
              <label className="Unbounded mb-2 ">Message</label>
              <textarea
                rows={5}
                placeholder="Type Your Message"
                className="w-full rounded p-3 focus:outline-none border border-gray-300 focus:border-[var(--prim-color)] transition-all duration-300 "
              />
            </div>
            <button className="px-6 py-3 text-lg mb-3 Unbounded rounded text-white bg-[var(--prim-color)] hover:bg-black transition-all duration-300 cursor-pointer">
              Send Message
            </button>
          </div>
          <div className="w-full lg:w-1/2 sticky top-22 left-0 h-[100%] gap-3 border border-gray-300 rounded-lg px-5 py-4 hover:border-[var(--prim-color)] transition-all duration-300 cursor-pointer">
            <h2 className="Unbounded text-2xl mb-8 ">Get In Touch</h2>
            <div className="flex flex-col  lg:mb-0 mb-5">
              <div className="flex flex-col gap-y-6 mt-3">
                <p className="text-lg text-[var(--prim-color)] font-semibold mb-2 ">
                  <i className="bi bi-geo-alt-fill   text-[var(--prim-color)] border border-2 bg-white px-3 py-2 mr-3 rounded-full "></i>
                  789 Inner Lane, Biyes park, California
                </p>
                <p className=" text-lg  text-[var(--prim-color)] font-semibold mb-2  ">
                  <i className="bi bi-telephone-fill text-xl  text-[var(--prim-color)] border border-2 px-3 py-2 mr-3 rounded-full "></i>
                  (+91)123456789
                </p>
                <p className=" text-lg  text-[var(--prim-color)] font-semibold mb-2   ">
                  <i className="bi bi-envelope-fill text-xl  text-[var(--prim-color)] border border-2 px-3 py-2 mr-3 rounded-full "></i>
                  webexample@gmail.com
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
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
    </>
  );
}

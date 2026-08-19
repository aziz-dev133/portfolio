import React from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  GitBranch,
  //   Linkedin,
} from "lucide-react";
import{
  FaFacebookF,
  FaWhatsapp,FaInstagram
}from 'react-icons/fa'

function Contact() {
  return (
    <section className="min-h-screen bg-slate-900 px-4 py-16 sm:px-6 lg:px-8" id="call">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Get In Touch
          </p>

          <h1 className="text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            Contact <span className="text-cyan-400">Me</span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">
            Have a project in mind or want to work together? Feel free to send
            me a message. I'd love to hear from you.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Contact Information */}
          <div className="rounded-2xl border border-slate-700/60 bg-slate-800/50 p-6 shadow-xl sm:p-8">
            <h2 className="text-2xl font-bold text-white">Let's talk</h2>

            <p className="mt-3 text-sm leading-6 text-slate-400 sm:text-base">
              Whether you have a question, a project idea, or just want to
              connect, you can reach me through the information below.
            </p>

            {/* Contact Items */}
            <div className="mt-8 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
                  <Mail size={21} />
                </div>

                <div>
                  <p className="text-sm text-slate-400">Email</p>
                  <p className="mt-1 break-all text-sm font-medium text-white sm:text-base">
                    azizbayani65@email.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
                  <Phone size={21} />
                </div>

                <div>
                  <p className="text-sm text-slate-400">Phone</p>
                  <p className="mt-1 text-sm font-medium text-white sm:text-base">
                    +93 777080219
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
                  <MapPin size={21} />
                </div>

                <div>
                  <p className="text-sm text-slate-400">Location</p>
                  <p className="mt-1 text-sm font-medium text-white sm:text-base">
                    Kabul, Afghanistan
                  </p>
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="mt-10 border-t border-slate-700 pt-6">
              <p className="mb-4 text-sm text-slate-400">Find me on</p>

              <div className="flex gap-3">
                <a
                  href="http://github.com/aziz-dev133"
                  title="github"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 text-slate-300 transition hover:border-cyan-400 hover:text-cyan-400"
                >
                  <GitBranch size={19} />
                </a>
               
                <a
                  href="http://www.facebook.com/profile.php?id=61574993391713"
                  title="facebook"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 text-slate-300 transition hover:border-cyan-400 hover:text-cyan-400"
                >
                  <FaFacebookF size={19} />
                </a>
               
                <a
                  href="http://wa.me/93777080219"
                  title="whatsapp"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 text-slate-300 transition hover:border-cyan-400 hover:text-cyan-400"
                >
                  <FaWhatsapp size={19} />l
                </a>
                <a
                  href=""
                  title="instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 text-slate-300 transition hover:border-cyan-400 hover:text-cyan-400"
                >
                  <FaInstagram size={19} />
                </a>
               
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-2xl border border-slate-700/60 bg-slate-800/50 p-6 shadow-xl sm:p-8">
            <h2 className="text-2xl font-bold text-white">Send me a message</h2>

            <form className="mt-7 space-y-5">
              {/* Name */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Your Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
                />
              </div>

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
                />
              </div>

              {/* Subject */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Subject
                </label>

                <input
                  type="text"
                  placeholder="What is this about?"
                  className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
                />
              </div>

              {/* Message */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Message
                </label>

                <textarea
                  rows="5"
                  placeholder="Write your message..."
                  className="w-full resize-none rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
                />
              </div>

              {/* Button */}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300 active:scale-[0.98]"
              >
                Send Message
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          API Monitoring
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
          Track API SLA Violations<br />
          <span className="text-[#58a6ff]">Before They Cost You</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          Monitor API response times across all your endpoints, set custom SLA thresholds, and get instant alerts via email or webhook when violations occur. Built for API product managers and DevOps teams.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-lg px-10 py-4 rounded-lg transition-colors duration-200"
        >
          Start Monitoring — $19/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">No credit card required for 14-day trial. Cancel anytime.</p>

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-3 mt-12">
          {["Real-time response tracking", "Custom SLA thresholds", "Email & webhook alerts", "Violation history", "Multi-endpoint support", "Uptime reporting"].map((f) => (
            <span key={f} className="bg-[#161b22] border border-[#30363d] text-[#8b949e] text-sm px-4 py-2 rounded-full">{f}</span>
          ))}
        </div>
      </section>

      {/* Metrics preview */}
      <section className="max-w-4xl mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-3 h-3 rounded-full bg-red-500"></span>
            <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
            <span className="w-3 h-3 rounded-full bg-green-500"></span>
            <span className="ml-2 text-xs text-[#8b949e] font-mono">sla-dashboard.app</span>
          </div>
          <div className="grid grid-cols-3 gap-4 mb-6">
            {[
              { label: "Avg Response", value: "142ms", ok: true },
              { label: "SLA Violations", value: "3 today", ok: false },
              { label: "Uptime", value: "99.94%", ok: true }
            ].map((m) => (
              <div key={m.label} className="bg-[#0d1117] rounded-lg p-4 text-center">
                <div className={`text-2xl font-bold ${m.ok ? "text-[#3fb950]" : "text-[#f85149]"}`}>{m.value}</div>
                <div className="text-xs text-[#8b949e] mt-1">{m.label}</div>
              </div>
            ))}
          </div>
          <div className="space-y-2">
            {[
              { endpoint: "/api/users", time: "98ms", status: "ok" },
              { endpoint: "/api/orders", time: "1240ms", status: "violation" },
              { endpoint: "/api/products", time: "210ms", status: "ok" },
              { endpoint: "/api/auth/token", time: "55ms", status: "ok" }
            ].map((row) => (
              <div key={row.endpoint} className="flex items-center justify-between bg-[#0d1117] rounded px-4 py-2">
                <span className="font-mono text-sm text-[#c9d1d9]">{row.endpoint}</span>
                <span className={`text-sm font-semibold ${row.status === "ok" ? "text-[#3fb950]" : "text-[#f85149]"}`}>{row.time}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${row.status === "ok" ? "bg-[#1a3a2a] text-[#3fb950]" : "bg-[#3a1a1a] text-[#f85149]"}`}>
                  {row.status === "ok" ? "Within SLA" : "SLA Breach"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20 text-center">
        <h2 className="text-3xl font-bold text-white mb-3">Simple Pricing</h2>
        <p className="text-[#8b949e] mb-10">One plan. Everything included.</p>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$19<span className="text-xl text-[#8b949e] font-normal">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-8">Everything you need to stay SLA-compliant</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Up to 50 monitored endpoints",
              "1-minute check intervals",
              "Custom SLA thresholds per endpoint",
              "Email & webhook alerts",
              "30-day violation history",
              "CSV & JSON export",
              "Priority support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-[#c9d1d9]">
                <span className="text-[#3fb950] font-bold">✓</span>{item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors duration-200"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-3xl font-bold text-white text-center mb-10">FAQ</h2>
        <div className="space-y-6">
          {[
            {
              q: "How does SLA violation detection work?",
              a: "You set a maximum acceptable response time per endpoint (e.g. 500ms). Our system pings your endpoints every minute and flags any response that exceeds your threshold as an SLA violation, logging it and triggering your configured alerts."
            },
            {
              q: "What alert channels are supported?",
              a: "We support email alerts and outbound webhooks. Webhooks can integrate with Slack, PagerDuty, or any custom system that accepts HTTP POST requests."
            },
            {
              q: "Can I cancel anytime?",
              a: "Yes. There are no long-term contracts. Cancel your subscription at any time from your account settings and you won't be charged again."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="font-semibold text-white mb-2">{item.q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#30363d] text-center py-8 text-sm text-[#8b949e]">
        © {new Date().getFullYear()} API SLA Tracker. All rights reserved.
      </footer>
    </main>
  )
}

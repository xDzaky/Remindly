import { useMemo, useState } from "react";
import Icon from "./Icon.jsx";

const filters = [
  { id: "all", label: "All Commands", icon: null },
  { id: "reminders", label: "Reminders", icon: "solar:bell-bing-linear" },
  { id: "polls", label: "Polls", icon: "solar:graph-linear" },
  { id: "settings", label: "Settings", icon: "solar:settings-linear" }
];

const commands = [
  {
    category: "reminders",
    accent: "blue",
    icon: "solar:bell-bing-linear",
    name: "/remind",
    description: "Schedule a new reminder",
    usage: "/remind <time> <message> [recurring] [channel]",
    extraLabel: "Time formats",
    extraItems: ["1h", "30m", "tomorrow 9am", "2026-04-15 14:30"],
    example: "/remind 2h Check server status"
  },
  {
    category: "reminders",
    accent: "blue",
    icon: "solar:checklist-linear",
    name: "/reminders",
    description: "List all your active reminders",
    usage: "/reminders [show_all]",
    body: "Shows all your scheduled reminders with ID, time, message, and channel."
  },
  {
    category: "reminders",
    accent: "blue",
    icon: "solar:calendar-linear",
    name: "/calendar",
    description: "View reminders in calendar format",
    usage: "/calendar [filter]",
    extraLabel: "Filter options",
    extraItems: ["today", "week", "month", "all"]
  },
  {
    category: "reminders",
    accent: "blue",
    icon: "solar:trash-bin-2-linear",
    name: "/deletereminder",
    description: "Delete a scheduled reminder",
    usage: "/deletereminder <reminder_id>",
    body: (
      <>
        Get reminder ID from <code className="text-blue-400">/reminders</code> command.
      </>
    )
  },
  {
    category: "polls",
    accent: "indigo",
    icon: "solar:graph-linear",
    name: "/vote",
    description: "Create a poll with single or multiple choice",
    usage: "/vote <question> <option1> <option2> [option3-5] [vote_type] [anonymous]",
    list: [
      "Single choice (radio button)",
      "Multiple choice (checkbox)",
      "Anonymous voting",
      "Up to 5 options per poll"
    ]
  },
  {
    category: "polls",
    accent: "indigo",
    icon: "solar:list-check-linear",
    name: "/polls",
    description: "View all active polls in the server",
    usage: "/polls",
    body: "Shows all active polls with Poll ID, creator, vote count, and type."
  },
  {
    category: "polls",
    accent: "indigo",
    icon: "solar:stop-circle-linear",
    name: "/endvote",
    description: "End a poll and show final results",
    usage: "/endvote <poll_id>",
    body: "Only poll creator can end it. Has autocomplete for poll IDs."
  },
  {
    category: "polls",
    accent: "indigo",
    icon: "solar:chart-2-linear",
    name: "/pollresults",
    description: "View current results of a poll",
    usage: "/pollresults <poll_id>",
    body: "Shows live results with voter names (if not anonymous)."
  },
  {
    category: "settings",
    accent: "cyan",
    icon: "solar:global-linear",
    name: "/settimezone",
    description: "Set your timezone for reminders",
    usage: "/settimezone <timezone>",
    extraLabel: "Examples",
    extraItems: ["Asia/Jakarta", "America/New_York", "Europe/London"]
  },
  {
    category: "settings",
    accent: "cyan",
    icon: "solar:question-circle-linear",
    name: "/help",
    description: "Show help and command reference",
    usage: "/help",
    body: "Displays quick reference for all commands in Discord."
  }
];

const accentClasses = {
  blue: {
    wrapper: "bg-blue-500/10 border-blue-500/30 text-blue-400",
    code: "text-blue-400"
  },
  indigo: {
    wrapper: "bg-indigo-500/10 border-indigo-500/30 text-indigo-400",
    code: "text-indigo-400"
  },
  cyan: {
    wrapper: "bg-cyan-500/10 border-cyan-500/30 text-cyan-400",
    code: "text-cyan-400"
  }
};

function CommandItem({ command }) {
  const accent = accentClasses[command.accent];

  return (
    <details className="group cmd-item glass-panel rounded-xl overflow-hidden" data-category={command.category}>
      <summary className="px-6 py-4 flex items-center justify-between cursor-pointer hover:bg-white/[0.02] transition-colors">
        <div className="flex items-center gap-4">
          <div className={`h-10 w-10 rounded-lg border flex items-center justify-center ${accent.wrapper}`}>
            <Icon name={command.icon} className="text-lg" strokeWidth="1.5" />
          </div>
          <div>
            <code className={`${accent.code} font-mono`}>{command.name}</code>
            <p className="text-xs text-neutral-500 mt-0.5">{command.description}</p>
          </div>
        </div>
        <Icon name="solar:alt-arrow-down-linear" className="text-neutral-500 transition-transform group-open:rotate-180" strokeWidth="1.5" />
      </summary>
      <div className="px-6 pb-5 pt-2 border-t border-neutral-800/50 ml-14">
        <div className="space-y-3 text-sm">
          <div>
            <span className="text-neutral-500">Usage</span>
            <code className="block mt-1 text-neutral-300 bg-neutral-900 px-3 py-2 rounded-lg text-xs">{command.usage}</code>
          </div>

          {command.extraItems ? (
            <div>
              <span className="text-neutral-500">{command.extraLabel}</span>
              <div className="flex flex-wrap gap-2 mt-1">
                {command.extraItems.map((item) => (
                  <code key={item} className="text-neutral-400 bg-neutral-900 px-2 py-1 rounded text-xs">
                    {item}
                  </code>
                ))}
              </div>
            </div>
          ) : null}

          {command.example ? (
            <div>
              <span className="text-neutral-500">Example</span>
              <code className="block mt-1 text-neutral-300 bg-neutral-900 px-3 py-2 rounded-lg text-xs">{command.example}</code>
            </div>
          ) : null}

          {command.list ? (
            <div>
              <span className="text-neutral-500">Options</span>
              <ul className="mt-1 text-neutral-400 space-y-1">
                {command.list.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          ) : null}

          {command.body ? <p className="text-neutral-400">{command.body}</p> : null}
        </div>
      </div>
    </details>
  );
}

export default function CommandFilter() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredCommands = useMemo(() => {
    if (activeFilter === "all") return commands;
    return commands.filter((command) => command.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="commands" className="py-24 bg-gradient-to-b from-[#0a0a0a] to-[#050505] border-b border-neutral-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="text-xs uppercase text-neutral-500 tracking-widest mb-4">All Commands</p>
          <h2 className="text-3xl sm:text-4xl font-medium tracking-tighter text-neutral-100 mb-3">Command Reference</h2>
          <p className="text-neutral-400">Complete list of available slash commands</p>
        </div>

        <div className="flex flex-wrap gap-3 mb-8">
          {filters.map((filter) => {
            const isActive = activeFilter === filter.id;

            return (
              <button
                key={filter.id}
                type="button"
                className={`cmd-filter px-4 py-2 rounded-lg glass-panel text-sm font-medium transition-all ${
                  isActive ? "active text-blue-400 border-blue-500/30" : "text-neutral-400 hover:text-neutral-200"
                }`}
                data-filter={filter.id}
                onClick={() => setActiveFilter(filter.id)}
              >
                {filter.icon ? <Icon name={filter.icon} className="mr-1.5" strokeWidth="1.5" /> : null}
                {filter.label}
              </button>
            );
          })}
        </div>

        <div className="space-y-3" id="commands-list">
          {filteredCommands.map((command) => (
            <CommandItem key={command.name} command={command} />
          ))}
        </div>

        <div className="mt-12 glass-panel p-6 rounded-xl border-blue-500/20">
          <div className="flex items-start gap-4">
            <div className="h-10 w-10 shrink-0 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <Icon name="solar:lightbulb-linear" className="text-lg" strokeWidth="1.5" />
            </div>
            <div>
              <h4 className="font-medium text-neutral-100 mb-2">Pro Tips</h4>
              <ul className="space-y-1.5 text-sm text-neutral-400">
                <li>• Poll IDs appear in the footer of every poll message</li>
                <li>• Use <code className="bg-neutral-900 px-1.5 py-0.5 rounded text-xs text-indigo-400">/polls</code> to quickly find all active poll IDs</li>
                <li>• Set timezone once with <code className="bg-neutral-900 px-1.5 py-0.5 rounded text-xs text-cyan-400">/settimezone</code> for automatic conversion</li>
                <li>• Ended polls are automatically cleaned up after 30 days</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

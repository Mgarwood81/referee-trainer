/*
 * One-page rule cheat sheets by age group, summarised from the NAGA Rules (2023)
 * and NAGA's divisions list. Each sheet is a list of boxes; each box has a title
 * and either bullet items or a small table.
 */
window.CHEATSHEETS = [
  {
    id: "kids",
    title: "Kids",
    subtitle: "13 and under",
    boxes: [
      {
        title: "Match basics",
        items: [
          "Novice to Advanced: 3 min. Expert: 4 min.",
          "Overtime (if needed): 1 min, not sudden death.",
          "No-Gi count: 2 seconds. Gi count: 3 seconds.",
          "Minor fouls: usually several verbal warnings before any points.",
        ],
      },
      {
        title: "Skill levels (U.S.)",
        table: {
          head: ["Level", "Experience", "Belts"],
          rows: [
            ["Novice", "6 mo or less", "White. NO submissions, points only"],
            ["Beginner", "6-18 mo", "White, gray"],
            ["Intermediate", "18 mo-3 yr", "White, gray, yellow"],
            ["Advanced", "3-5 yr", "White to orange"],
            ["Expert", "5 yr +", "Any"],
          ],
        },
        note: "Europe Youth: Beginner 6 mo-1 yr, Intermediate 1-3 yr, Expert 3 yr +, no Advanced.",
      },
      {
        title: "Legal",
        good: true,
        items: [
          "Straight armbar, omoplata",
          "Triangle (pulling the head is OK)",
          "Guillotine, on the ground only",
          "Rear naked choke from the back",
          "Gogoplata from the bottom only",
          "Forearm choke (no elbow on throat)",
          "Gi Ezekiel (fingers in own sleeve)",
          "Shoulder pressure / crossface",
        ],
      },
      {
        title: "Illegal",
        bad: true,
        items: [
          "ANY attack below the waist (No-Gi and Gi)",
          "Neck cranks, twisters, electric chair",
          "Wrist locks, bicep or calf slicers",
          "Body or neck squeezes with the legs",
          "No-Gi Ezekiel, No-Gi style baseball bat choke",
          "Rear naked style choke from mount",
          "Knee or shin on throat from top",
          "Chokes with no arm inside (except the 4 allowed)",
          "Scissor takedowns, slams, jumping guard",
          "Boston crab or bear crawl guard passes",
        ],
      },
      {
        title: "Referee calls",
        items: [
          "Standing guillotine: stop, penalty warning. Second time: DQ.",
          "Opponent jumps guard to escape a guillotine: jumper is penalised, no points for the guillotine, restart standing.",
          "Hold turns into a neck crank: stop, give points for the attempt, restart in position without it.",
          "Guillotine swept into mount: 2-3 seconds to finish, then restart in mount without it.",
          "Scarf hold cranking the neck: move it to modified scarf hold.",
          "Defender shrugs into a legal choke: still legal.",
        ],
      },
    ],
  },

  {
    id: "teens",
    title: "Teens",
    subtitle: "14 to 17",
    boxes: [
      {
        title: "Match basics",
        items: [
          "Novice to Advanced: 3 min. Expert: 4 min.",
          "Overtime (if needed): 1 min, not sudden death.",
          "No-Gi count: 2 seconds. Gi count: 3 seconds.",
          "Teen Novice HAS submissions (unlike Kids Novice).",
        ],
      },
      {
        title: "Skill levels (U.S.)",
        table: {
          head: ["Level", "Experience", "Belts"],
          rows: [
            ["Novice", "6 mo or less", "White"],
            ["Beginner", "6-18 mo", "White, gray"],
            ["Intermediate", "18 mo-3 yr", "White, gray, yellow"],
            ["Advanced", "3-5 yr", "White to orange"],
            ["Expert", "5 yr +", "Blue belts must do Expert"],
          ],
        },
        note: "Purple belt teens compete as adults. Europe Youth: Beginner 6 mo-1 yr, Intermediate 1-3 yr, Expert 3 yr +.",
      },
      {
        title: "Legal",
        good: true,
        items: [
          "Straight ankle lock, no reaping (No-Gi and Gi)",
          "Straight knee bar (No-Gi only)",
          "Standing guillotine",
          "Baseball bat choke (No-Gi and Gi)",
          "Triangle (pulling the head is OK)",
          "Armbar, omoplata, gogoplata from the bottom",
          "Rear naked from the back, forearm choke",
          "Gi Ezekiel",
          "Jumping guard: Teen Expert only, attacking flying submissions",
        ],
      },
      {
        title: "Illegal",
        bad: true,
        items: [
          "Heel hooks, toe holds, any twisting leg lock",
          "Knee bars in Gi",
          "Neck cranks, twisters, electric chair",
          "Wrist locks, bicep or calf slicers",
          "Body or neck squeezes with the legs",
          "No-Gi Ezekiel",
          "Rear naked style choke from mount",
          "Knee or shin on throat from top",
          "Chokes with no arm inside (except rear naked, guillotine, gogoplata, forearm)",
          "Scissor takedowns, slams, Boston crab or bear crawl passes",
        ],
      },
      {
        title: "Referee calls",
        items: [
          "Reaping: outside leg may not cross the hip or go over the attacking thigh.",
          "Hold turns into a neck crank: stop, give points for the attempt, restart in position without it.",
          "Guillotine swept into mount: 2-3 seconds to finish, then restart in mount without it.",
          "No guillotines started from top mount, top closed guard or top knee on belly.",
          "Defender shrugs into a legal choke: still legal.",
        ],
      },
    ],
  },

  {
    id: "adults",
    title: "Adults",
    subtitle: "18 and over",
    boxes: [
      {
        title: "Match times",
        table: {
          head: ["Division", "Time"],
          rows: [
            ["Adult 18-29 Novice, Beginner, White", "4 min"],
            ["Adult 18-29 Intermediate, Blue", "5 min"],
            ["Adult 18-29 Expert, Purple, Brown, Black", "6 min"],
            ["Master, Director, Executive (all)", "4 min"],
          ],
        },
        note: "Overtime: 2 min, one only, not sudden death. Ages: Adult 18-29, Master 30-39, Director 40-49, Executive 50+.",
      },
      {
        title: "No-Gi skill levels",
        table: {
          head: ["Level", "Experience", "Rule"],
          rows: [
            ["Novice", "6 mo or less", ""],
            ["Beginner", "6 mo-2 yr", ""],
            ["Intermediate", "2-5 yr", "Blue belts at least here"],
            ["Expert", "5 yr +", "Purple, brown, black"],
          ],
        },
      },
      {
        title: "No-Gi legality",
        items: [
          "Heel hooks: Intermediate and Expert only. Not Novice or Beginner.",
          "Almost everything else is legal at every level: neck cranks, twisters, toe holds, knee bars, wrist locks, slicers, compressions, Ezekiel, smothering.",
          "Scissor takedown: only with a hand on the mat first.",
          "Always illegal: slams, windpipe squeeze with the hand, fewer than 3 fingers, strikes, eyes, biting.",
        ],
      },
      {
        title: "Gi legality by belt",
        table: {
          head: ["Belt", "Adds"],
          rows: [
            ["White", "Straight ankle lock (outside only, no reaping). No jumping guard unless higher belts are in the division."],
            ["Blue / Purple", "Wrist locks, leg compressions on the torso, top mount naked choke, jumping guard"],
            ["Brown / Black", "Toe holds (inside), knee bars, bicep and calf slicers"],
          ],
        },
        note: "Never legal in Gi: heel hooks, neck cranks, twisters, scissor takedowns, slams, smothering. Purple-only division uses Blue/Purple rules; if brown or black are in it, Brown/Black rules.",
      },
      {
        title: "Penalties",
        table: {
          head: ["", "No-Gi", "Gi"],
          rows: [
            ["1st", "Warning", "Warning"],
            ["2nd", "Warning", "Advantage to opponent"],
            ["3rd", "+1 to opponent", "+2 to opponent"],
            ["4th", "+1 to opponent", "DQ"],
            ["5th", "DQ", ""],
          ],
        },
        note: "Serious fouls can skip straight to DQ. Leaving the mat to escape a submission: immediate DQ.",
      },
    ],
  },
];

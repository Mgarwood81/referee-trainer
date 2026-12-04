/*
 * Quick reference content, summarised in our own words from the NAGA Rules
 * (copyright 2023 North American Grappling Association). Page numbers point
 * to that rulebook so referees can check the full wording.
 *
 * Items marked `check: true` are places where the rulebook is ambiguous or
 * where this summary had to interpret a table. Confirm them before relying on them.
 */
window.GUIDE = {
  sourceNote:
    "Unofficial study aid. Summarised from the NAGA Rules (2023 edition). The official NAGA rulebook always takes priority.",

  sections: [
    {
      id: "referee",
      title: "Referee role and conduct",
      tag: "general",
      pages: "2-4",
      blocks: [
        {
          type: "list",
          items: [
            "Safety comes first. The referee may stop any match at any moment if injury looks likely, whatever the skill level or belt.",
            "Referee decisions are final. Competitors, coaches and spectators cannot argue a call during the event.",
            "Officiate every match by the rulebook, with no bias toward any competitor, coach or team.",
            "Competitors wait at the edge of the mat until the referee invites them on.",
            "Shoes must be worn off the mat and removed before stepping onto it.",
            "Coaches and spectators never step on the mat. If they do, the competitor can be penalised and the person removed. The exception is a serious injury, where a coach or family member may attend without getting in the way of medical staff or the referee.",
            "Talking to the referee during a match is not allowed and can lead to penalties or disqualification.",
          ],
        },
      ],
    },

    {
      id: "winning",
      title: "How a match is won",
      tag: "general",
      pages: "5-7",
      blocks: [
        {
          type: "list",
          items: [
            "Four ways to win: submission, points, referee decision, or opponent disqualification.",
            "A tap is tapping the opponent, yourself or the mat more than once with an open hand. If the hands are trapped, a foot or even the head can tap.",
            "A verbal tap (saying stop or tap, or yelling out) only counts when the competitor is caught in a submission.",
            "Yelling in pain outside a submission: the referee (and medic if needed) checks the competitor and the match goes on if they can continue. A second time in the same match is a disqualification.",
            "Yelling out because of a cramp is an immediate disqualification.",
            "If a submission cannot be escaped and injury looks imminent, the referee can stop the match and award the win to the attacker.",
          ],
        },
      ],
    },

    {
      id: "nogi-points",
      title: "No-Gi scoring",
      tag: "nogi",
      pages: "7-17",
      blocks: [
        {
          type: "table",
          head: ["Action", "Points"],
          rows: [
            ["Takedown", "1 or 2"],
            ["Submission attempt", "1 or 2"],
            ["Sweep (from any guard)", "2"],
            ["Side control (any variation)", "2"],
            ["Mount / back mount", "2"],
            ["Back grab / back control", "2"],
            ["Knee on belly", "2"],
          ],
        },
        {
          type: "callout",
          text: "No-Gi control count is 2 seconds. There are no advantages in No-Gi.",
        },
        {
          type: "sub",
          title: "Takedowns",
          items: [
            "2 points: the competitor starts the takedown (or makes a strong counter takedown) and holds a dominant top position for 2 full seconds.",
            "Being first to shoot does not mean only you can score. A counter takedown can earn the 2.",
            "1 point: a takedown without 2 seconds of top control. To qualify, the opponent's rear, back or side, or two knees and a hand, or two hands and a knee, must touch the mat.",
            "Snap down to all fours: you must go straight around and control the back for 2 seconds to get 2. Snap down to three points facing you with you on top is 1. Opponent only posts on hands is 0.",
            "Full hip throw where the thrower stays standing and the opponent lands flat: 1 point (no control). If the thrower follows to the mat and controls, 2.",
            "Takedown then opponent rolls you to the bottom: 1 point for the takedown.",
            "Opponent must be on both feet to be taken down. The attacker can be on feet, knees, or one of each.",
            "Takedown started, opponent pulls guard: get them to their back within 3 seconds, then 2 seconds control, for 2.",
            "Hand already on the leg when the opponent pulls guard: 2 once 2 seconds of control are shown.",
            "Takedown attempted after the opponent has already started pulling guard: no points.",
            "Sitting or butt-scooting without first making contact concedes a 1 point takedown to the standing opponent. This is not a penalty.",
            "Attacker caught in a submission during the takedown: 1 point at first, a second point if they escape and establish top control.",
            "Takedown is certain but the pair go out of bounds by accident: 1 point can be given and they restart standing in the centre.",
            "Jumping on the back to take down and ending in back grab facing up: 2 for the takedown plus 2 for the back.",
          ],
        },
        {
          type: "sub",
          title: "Submission attempts",
          items: [
            "2 points: full and strong attempt where the opponent is in danger of tapping or of injury.",
            "1 point: a real, significant attempt that is not yet full and strong. Give it as soon as you see it. If it later becomes full and strong, add 1 more (2 total).",
            "Simply locking a position without trying to finish (e.g. holding a kimura grip without pulling, or crossing legs for a triangle and going back to closed guard) scores nothing.",
            "Chaining different full and strong attempts scores each one.",
            "Serious attempt stopped out of bounds: restart standing in the centre and award 1 or 2. The submission is never recreated in the centre.",
          ],
        },
        {
          type: "sub",
          title: "Sweeps",
          items: [
            "2 points: from any form of guard, reverse and stay on top for 2 seconds.",
            "Reversals from positions that are not guard, and escapes, score nothing. But if a reversal ends in side control or mount, score 2 for that position.",
            "Sweep that ends in mount or side control: 2 for the sweep plus 2 for the position.",
            "Guard to the back while the opponent is on hands and knees: 2. Sweep and back grab together: 2 plus 2.",
            "Turtle is not a guard, but an aggressive move from guard to turtle into a sweep in one motion is a sweep.",
            "If the 'sweep' only happened because the bottom player attacked a leg lock and the top player stood out of it, no sweep points.",
            "Both pull guard together: the one who comes up on top of the other's guard with 2 seconds control gets 2. If neither attacks or sweeps, both are penalised for stalling (no forced stand-up).",
          ],
        },
        {
          type: "sub",
          title: "Positions",
          items: [
            "Side control: any secure top control lending itself to submissions, except mount and knee on belly. Includes cross side, scarf hold, modified scarf, north-south and secure top turtle (90 degrees to the head). Must be free of the legs and of submissions, with 2 seconds control.",
            "Moving from one side control variation to another scores nothing.",
            "Mount includes mount, back mount, technical mount and S-mount. Opponent can be on back, side or stomach.",
            "One knee and one foot down still counts as mount. Two feet down does not. Back mount on a flat opponent needs both knees down.",
            "One knee over an arm is fine. A knee over both arms is not mount.",
            "Reverse mount (facing the legs) and mounted triangle are not mount. A mounted triangle from guard can still score the sweep and the submission attempt.",
            "Back grab: both heels hooked on the inner thighs. One foot may be over an arm. Body triangle and crossed ankles also count. Legs over both arms do not.",
            "Knee on belly: one knee at least halfway across the torso, other foot on the floor, facing the head, 2 seconds. Knee on back scores nothing.",
            "Switching knee on belly to the other side does not re-score. Going back from knee on belly to side control does not re-score.",
            "Moving down (mount to side control or knee on belly) scores nothing. Mount to back, or back to mount, scores another 2.",
          ],
        },
        {
          type: "callout",
          text: "6 point positional cap: at most 6 positional points in a row (e.g. side control to knee on belly to mount). After that only submission points can be given until the opponent escapes and the positions reset.",
        },
      ],
    },

    {
      id: "nogi-penalties",
      title: "No-Gi stalling and penalties",
      tag: "nogi",
      pages: "20-22",
      blocks: [
        {
          type: "table",
          head: ["Offence", "Result"],
          rows: [
            ["1st", "Verbal warning"],
            ["2nd", "Verbal warning (optional)"],
            ["3rd", "Opponent gets 1 point"],
            ["4th", "Opponent gets 1 point"],
            ["5th", "Disqualification"],
          ],
        },
        {
          type: "list",
          items: [
            "Fouls add up across types. They do not need to be the same foul.",
            "The referee does not have to use every step. A serious foul can go straight to one warning or disqualification.",
            "Kids (13 and under) usually get several verbal warnings without points for minor fouls.",
            "Stalling can be called from any position, standing or on the ground. The only exception is while applying or defending a submission.",
            "After a first stalling call, more can be given every 20 seconds if the stalling continues.",
            "On the third ground stalling infraction the referee may restart standing.",
            "Taking someone down and backing off two or more steps is a stalling penalty. Restart in the position earned, or standing if none.",
            "Standing up in someone's guard: you cannot wave them up. You must engage or be penalised. If they choose to stand, no penalty.",
            "One knee down without trying to shoot is a penalty.",
            "Leaving the mat on purpose to avoid a takedown is a penalty. Leaving on purpose to avoid a submission is an immediate disqualification.",
          ],
        },
        {
          type: "sub",
          title: "Grounds for disqualification",
          items: [
            "Intentional slamming (including lifting from closed guard and driving down, even from inches up). The referee decides between warning, division DQ, event DQ or expulsion.",
            "Spiking or driving the opponent's head into the mat; wrestling-style suplex.",
            "Flagrant disrespect to referee, opponent or staff (swearing, shoving).",
            "Intentional striking.",
            "Not releasing a submission after a tap.",
            "Vomit, urine or faeces during a match, or spitting on the mat.",
            "Bleeding again from the same injury in the same match (not an event DQ).",
          ],
        },
      ],
    },

    {
      id: "nogi-legality",
      title: "No-Gi legal and illegal techniques",
      tag: "nogi",
      pages: "18-19, 26-53",
      blocks: [
        {
          type: "callout",
          text: "Kids Novice divisions allow no submissions at all.",
        },
        {
          type: "table",
          head: ["Technique", "Kids (13 and under)", "Teens (14-17)", "Adults (all ages 18+)"],
          rows: [
            ["Straight ankle lock", "No", "Yes (no reaping)", "Yes"],
            ["Straight knee bar", "No", "Yes", "Yes"],
            ["Toe hold", "No", "No", "Yes"],
            ["Heel hook (any)", "No", "No", "Intermediate and Expert only"],
            ["Calf slicer", "No", "No", "Yes"],
            ["Bicep slicer", "No", "No", "Yes"],
            ["Body or neck compression with legs", "No", "No", "Yes"],
            ["Neck crank", "No", "No", "Yes"],
            ["Twister / spine lock", "No", "No", "Yes"],
            ["Electric chair", "No", "No", "Yes"],
            ["Wrist lock", "No", "No", "Yes"],
            ["No-Gi Ezekiel", "No", "No", "Yes"],
            ["Triangle, pulling the head", "Yes", "Yes", "Yes"],
            ["Guillotine", "Yes, not standing", "Yes, standing OK", "Yes"],
            ["Straight armbar", "Yes", "Yes", "Yes"],
            ["Omoplata", "Yes", "Yes", "Yes"],
            ["Gogoplata", "Bottom only", "Bottom only", "Yes"],
            ["Shoulder pressure / crossface", "Yes", "Yes", "Yes"],
            ["Scissor takedown", "No", "No", "Only with a hand on the mat first"],
            ["Smothering (hand over mouth and nose)", "No", "No", "Yes"],
            ["Jumping guard", "No", "Expert only, attacking flying submissions", "Yes"],
            ["Slamming", "No", "No", "No"],
            ["Squeezing the windpipe with hand", "No", "No", "No"],
          ],
        },
        {
          type: "sub",
          title: "Always illegal, every division",
          items: [
            "Slamming on a takedown, to escape a position, or to escape a submission.",
            "Strikes of any kind, including head butts, knees and rapid pushing on the stomach from inside guard.",
            "Closed-hand or thumb pressure on the windpipe (an open-hand post is fine).",
            "Any pressure on the eyes; pressure on the groin or nose unless an unavoidable side effect of a legal technique.",
            "Small joint locks. No-Gi: must hold at least 3 fingers. No thumb pulling.",
            "Fish hooking, biting (including opening the mouth onto a choking forearm), hair pulling, pinching, fingers or toes in any orifice, spitting.",
            "Attacking before the start, after time, between match and overtime, or while the opponent is being seen by the medic or referee.",
            "Grabbing clothing. The only exception is grabbing your own shorts to defend a submission. Long pants below the knee can be grabbed like Gi pants.",
            "Throwing the opponent off the mat on purpose.",
          ],
        },
        {
          type: "sub",
          title: "Kids and Teens extra rules",
          items: [
            "No neck cranks. If a hold becomes a neck crank, the referee repositions the competitors, awards points for the initial attempt and restarts without the submission.",
            "Chokes without an arm inside are limited to four: rear naked, guillotine, gogoplata from the bottom and forearm choke (no elbow on the throat). All other No-Gi chokes need an arm inside.",
            "No rear naked style choke from mount (allowed from the back). No knee or shin on the throat from top.",
            "Guillotine that sweeps into mount: give 2 to 3 seconds to finish, then stop, award points and restart in mount without the guillotine. Guillotines may not be started from top mount, top closed guard or top knee on belly.",
            "A legal choke that becomes a neck crank only because the defender shrugged into it stays legal.",
            "No scissor takedowns, no Boston crab or bear crawl guard passes (Boston crab is allowed to escape a leg triangle).",
            "Teens: straight ankle lock with no reaping (outside leg cannot cross the hip or over the attacking thigh). Straight knee bar is the only other legal leg lock. Baseball bat choke is legal.",
            "Kids: no standing guillotine. First time is stopped with a penalty warning, second is a DQ. If the opponent jumps guard to defend, the jumper is penalised for jumping guard and no points are given for the guillotine. Baseball bat choke is illegal. Referee may move a scarf hold to modified scarf hold.",
          ],
        },
      ],
    },

    {
      id: "gi-points",
      title: "Gi (BJJ) scoring and advantages",
      tag: "gi",
      pages: "56-67",
      blocks: [
        {
          type: "table",
          head: ["Action", "Points"],
          rows: [
            ["Takedown", "2"],
            ["Sweep", "2"],
            ["Knee on belly", "2"],
            ["Guard pass", "3"],
            ["Mount / back mount", "4"],
            ["Back grab / back control", "4"],
          ],
        },
        {
          type: "callout",
          text: "Gi control count is 3 seconds. Points are given as the referee would silently count 'four'. One point beats any number of advantages.",
        },
        {
          type: "sub",
          title: "Key Gi observations",
          items: [
            "Opponent on one or two knees can still be taken down for 2, as long as the attacker had both feet on the floor.",
            "Counter takedown: only the counter scores; the original shot gets nothing.",
            "Takedown straight into a sweep by the opponent: advantage for the takedown, 2 for the sweep.",
            "Takedown that starts from the ground (e.g. scramble up from bottom side control with the same grips) scores nothing.",
            "Grip on the pants when the opponent pulls guard: 2 after 3 seconds control.",
            "Driving the opponent back down after they try to sweep scores nothing.",
            "Reversals never get an advantage in Gi.",
            "Takedown out of bounds started with both feet inside: if 3 seconds control is reached, restart in the same position in the centre for 2. If stopped earlier for safety, advantage and restart standing.",
            "Sweep must control the opponent's body to start the count (e.g. omoplata sweep).",
            "Sweep from 50/50 needs the full 3 seconds; it can never get an advantage.",
            "Sweep attempt that makes both stand: advantage. Opponent flees the area during a sweep: 2 for the sweep and a penalty to the one who fled.",
            "Both pull guard: first to come on top gets an advantage. If neither acts within 20 seconds, both are penalised and restarted standing.",
            "Guard pass (3) needs 3 seconds in a new position: mount, side, knee on stomach or north-south.",
            "Passing straight to the back: no pass points; 4 for the back if held 3 seconds.",
            "Pass to turtle and opponent recovers guard: advantage for the pass.",
            "Mount must face the head. One knee and one foot down still counts; a knee over both arms does not (advantage possible).",
            "Triangle from guard that sweeps to mount: no mount points, but sweep points and possibly an advantage.",
            "Back grab needs both feet hooked on the inner thighs. Body triangle or crossed feet score no back points (advantage possible).",
            "Points add up: guard pass straight to mount is 3 + 4.",
          ],
        },
        {
          type: "sub",
          title: "When to give an advantage",
          items: [
            "Near takedown: the opponent visibly loses balance and falls to a knee or rear.",
            "Controlling top half guard after advancing from another guard (not when the bottom player escaped mount or side into half guard).",
            "Any point-scoring position not held the full 3 seconds (not 50/50 sweeps).",
            "A submission the referee feels nearly finished the match.",
            "Advantages can stack (pass advantage plus mount advantage) and can be given after time runs out.",
            "A competitor who scores positions while caught in a submission and has not escaped by the end gets only one advantage.",
            "Single leg that drives the opponent out of bounds and is stopped for safety: advantage.",
            "Strong submission stopped out of bounds because of the attacker's own movement: may get an advantage, restart standing.",
          ],
        },
      ],
    },

    {
      id: "gi-penalties",
      title: "Gi penalties",
      tag: "gi",
      pages: "67-75",
      blocks: [
        {
          type: "table",
          head: ["Offence", "Result"],
          rows: [
            ["1st", "Verbal warning"],
            ["2nd", "Opponent gets an advantage"],
            ["3rd", "Opponent gets 2 points"],
            ["4th", "Disqualification"],
          ],
        },
        {
          type: "sub",
          title: "Gi penalty actions",
          items: [
            "Kneeling to one knee before making any contact.",
            "Pulling your lapels out while standing to stop the opponent gripping them.",
            "Stalling (another penalty possible every 20 seconds).",
            "Sitting to pull guard without a grip on the Gi.",
            "Fleeing to the edges of the area; pushing the opponent out on purpose.",
            "Holding fewer than four of the opponent's fingers.",
            "Fingers inside the opponent's sleeve or pant leg (inside your own is fine).",
            "Standing in guard and backing out 2 or more steps (one step back and any number of side steps are fine).",
            "Foot in the opponent's belt; hand inside the Gi to grip the lapel from inside.",
            "Foot on the lapel above the collarbone or behind the neck (next to your own lapel grip below the collarbone is fine).",
          ],
        },
        {
          type: "list",
          items: [
            "Penalties add up across types, and stalling counts with the others.",
            "Tied on points and advantages at the end: the competitor without penalties wins even though the board shows a tie.",
            "Kids usually get several warnings without points for minor fouls.",
            "Stalling can be called from top mount or back control only when it is blatant.",
          ],
        },
        {
          type: "sub",
          title: "Gi equipment and uniform",
          items: [
            "Any Gi colour or mix. Sleeves to the wrist bone, no more than 1.5 inches short. Pants to the ankle bone, same limit.",
            "BJJ or judo style tops only; thin karate or V-neck tops are not allowed.",
            "No slippery substances; no offensive patches.",
            "Rash guards encouraged under the Gi; T-shirts not allowed.",
            "Wrestling shoes and ear guards are NOT allowed in Gi (they are allowed in No-Gi).",
            "Groin protector (men) and mouthpiece required.",
          ],
        },
      ],
    },

    {
      id: "gi-legality",
      title: "Gi legal and illegal techniques",
      tag: "gi",
      pages: "76-119",
      blocks: [
        {
          type: "callout",
          text: "Adult belt rules apply to ages 18 and up. A purple belt only division uses blue/purple rules; if brown or black belts are in the division, brown/black rules apply.",
        },
        {
          type: "table",
          head: ["Technique", "Kids / Teens", "White", "Blue", "Purple", "Brown / Black"],
          rows: [
            ["Straight ankle lock", "Teens only (no reaping)", "Yes", "Yes", "Yes", "Yes"],
            ["Straight knee bar", "No", "No", "No", "No", "Yes"],
            ["Toe hold", "No", "No", "No", "No", "Yes"],
            ["Heel hook", "No", "No", "No", "No", "No"],
            ["Calf slicer", "No", "No", "No", "No", "Yes"],
            ["Bicep slicer", "No", "No", "No", "No", "Yes"],
            ["Body / neck compression with legs", "No", "No", "Yes", "Yes", "Yes"],
            ["Wrist lock", "No", "No", "Yes", "Yes", "Yes"],
            ["Neck crank", "No", "No", "No", "No", "No"],
            ["Twister / spine lock", "No", "No", "No", "No", "No"],
            ["Electric chair", "No", "Yes", "Yes", "Yes", "Yes"],
            ["No-Gi Ezekiel", "No", "Yes", "Yes", "Yes", "Yes"],
            ["Gi Ezekiel", "Yes", "Yes", "Yes", "Yes", "Yes"],
            ["Guillotine", "Yes (kids not standing)", "Yes", "Yes", "Yes", "Yes"],
            ["Triangle, pulling the head", "Yes", "Yes", "Yes", "Yes", "Yes"],
            ["Straight armbar / omoplata", "Yes", "Yes", "Yes", "Yes", "Yes"],
            ["Gogoplata", "Bottom only", "Yes", "Yes", "Yes", "Yes"],
            ["Scissor takedown", "No", "No", "No", "No", "No"],
            ["Jumping guard", "Teen Expert only", "No*", "Yes", "Yes", "Yes"],
            ["Slamming / windpipe squeeze / smothering", "No", "No", "No", "No", "No"],
          ],
        },
        {
          type: "list",
          items: [
            "*White belts may jump guard only when the division includes higher belts.",
            "Adult straight ankle locks go to the outside only. The inside leg may cross (50/50 is fine). If the outside leg crosses over in any way, it can be a disqualification even without a tap.",
            "Brown and black toe holds are applied to the inside. Heel hooks are illegal at every belt in Gi.",
            "Blue and above may also use the top mount naked choke.",
            "Teen Gi: straight ankle lock is the only leg attack. Kids Gi: no attacks below the waist at all.",
            "Gi Ezekiel is legal for kids and teens: arm round the neck, four fingers inside your own sleeve, other hand across the throat.",
          ],
        },
      ],
    },

    {
      id: "divisions",
      title: "Divisions and skill levels",
      tag: "general",
      pages: "NAGA divisions page",
      blocks: [
        {
          type: "table",
          head: ["Age category", "Ages"],
          rows: [
            ["Children", "13 and under"],
            ["Teens", "14-17"],
            ["Adult", "18-29"],
            ["Master", "30-39"],
            ["Director", "40-49"],
            ["Executive", "50 and over"],
          ],
        },
        {
          type: "sub",
          title: "Children U.S. (13 and under)",
          table: {
            head: ["Level", "Experience", "Belts allowed"],
            rows: [
              ["Novice (no submissions)", "6 months or less", "White only"],
              ["Beginner", "6 to 18 months", "White and gray"],
              ["Intermediate", "18 months to 3 years", "White, gray, yellow"],
              ["Advanced", "3 to 5 years", "White, gray, yellow, orange"],
              ["Expert", "5 years or more", "No belt limits"],
            ],
          },
        },
        {
          type: "sub",
          title: "Teens U.S. (14-17)",
          table: {
            head: ["Level", "Experience", "Belts allowed"],
            rows: [
              ["Novice (with submissions)", "6 months or less", "White only"],
              ["Beginner", "6 to 18 months", "White and gray (no blue)"],
              ["Intermediate", "18 months to 3 years", "White, gray, yellow (no blue)"],
              ["Advanced", "3 to 5 years", "White, gray, yellow, orange (no green)"],
              ["Expert", "5 years or more", "Blue belts must do Expert. Purple belts must compete as adults."],
            ],
          },
        },
        {
          type: "sub",
          title: "Europe Youth (17 and under)",
          table: {
            head: ["Level", "Experience", "Belt limits"],
            rows: [
              ["Novice", "6 months or less", "White only. Kids Novice has no submissions; Teen Novice has submissions."],
              ["Beginner", "6 months to 1 year", "No yellow, orange or green"],
              ["Intermediate", "1 to 3 years", "No orange or green"],
              ["Expert", "3 years or more", "No limits for 13 and under. Teens: no purple belts (compete as adults)."],
            ],
          },
          note: "Europe Youth has no Advanced level and its timelines are shorter than U.S. Children and Teens.",
        },
        {
          type: "sub",
          title: "Adult No-Gi (18 and over)",
          table: {
            head: ["Level", "Experience", "Belt rule"],
            rows: [
              ["Novice", "6 months or less", ""],
              ["Beginner", "6 months to 2 years", ""],
              ["Intermediate", "2 to 5 years", "Blue belts must enter at least Intermediate"],
              ["Expert", "5 years or more", "Purple, brown and black belts must enter Expert"],
            ],
          },
        },
        {
          type: "list",
          items: [
            "Adult Gi divisions go by belt: white, blue, purple, brown, black.",
            "Experience counts all grappling: BJJ, wrestling, judo, sambo and so on.",
            "A competitor competes in only one skill level (e.g. not No-Gi Beginner and Gi Intermediate) and, for adults, one weight class.",
            "Adults may also enter a younger age group (a 32 year old Master can do Master and Adult). That counts as two divisions.",
            "Repeat winners at a skill level may have to move up. NAGA can change a youth's placement after the check-in interview.",
            "Youth are matched within about a year of age and the same weight class where possible; if moved, the family is told and asked to approve.",
            "Two or more girls in a youth division get their own division; otherwise a girl may choose to compete with the boys.",
            "A competitor must compete in at least one match to win an award.",
          ],
        },
      ],
    },

    {
      id: "time",
      title: "Match times (No-Gi and Gi)",
      tag: "general",
      pages: "20, 80",
      blocks: [
        {
          type: "table",
          head: ["Division", "Time"],
          rows: [
            ["Kids (13 and under) and Teens (14-17), Novice to Advanced", "3 min"],
            ["Kids and Teens, Expert", "4 min"],
            ["Adults 18-29, Novice / Beginner / White belt", "4 min"],
            ["Masters 30-39, Directors 40-49, Executives 50+ (all levels and belts)", "4 min"],
            ["Adults 18-29, Intermediate / Blue belt", "5 min"],
            ["Adults 18-29, Expert / Purple, Brown and Black belt", "6 min"],
          ],
        },
      ],
    },

    {
      id: "ties",
      title: "Ties and overtime",
      tag: "general",
      pages: "23-24, 71",
      blocks: [
        {
          type: "steps",
          items: [
            "Initiation and aggression: who made the greater successful effort to attack and control (takedowns, sweeps, dominant positions and above all submissions).",
            "Pace, place and position: who set the tempo, who dictated where the match happened (moving forward while the other backs out of the centre), and who held dominant positions.",
            "Fewer warnings or penalties.",
            "One overtime period, which should be rare.",
          ],
        },
        {
          type: "list",
          items: [
            "Overtime starts straight away with no rest and no coaching.",
            "Not sudden death: most points or a submission in the period wins.",
            "Overtime is 2 minutes for Adult, Women, Masters, Directors and Executive divisions, and 1 minute for Kids and Teens.",
            "No-Gi has no advantages, so ties go to this decision process.",
          ],
        },
      ],
    },

    {
      id: "safety",
      title: "Blood, hygiene and equipment",
      tag: "general",
      pages: "29-31, 73-75",
      blocks: [
        {
          type: "list",
          items: [
            "Any blood seen: stop the match and the clock. The competitor gets 2 to 3 minutes to stop the bleeding.",
            "Bleeding again from the same injury in the same match is a disqualification from that match only. A new injury starts the process again.",
            "Bleeding means blood shows on a white cloth pressed on the area.",
            "No communicable skin conditions (ringworm, impetigo, herpes).",
            "Clean uniform, clean body, no odour, short nails. If not, the referee does not let them compete.",
            "Long hair must be tied. Spiked hair that could hurt the eyes, and spray paint that runs, are not allowed.",
            "No-Gi minimum: groin protector (men), mouthpiece, drawstring shorts with no pockets or zips. Wrestling shoes and ear guards are allowed.",
            "No excessive taping. Braces cannot have exposed metal.",
          ],
        },
      ],
    },

    {
      id: "sandbagging",
      title: "Sandbagging",
      tag: "general",
      pages: "2018 handout",
      blocks: [
        {
          type: "list",
          items: [
            "Competing below your real skill level is not allowed.",
            "If it is obvious during a match, the referee stops the match and moves the competitor to the right level.",
            "NAGA can also remove a competitor from results after the event.",
          ],
        },
        { type: "callout", text: "This comes from the 2018 summary handout; the 2023 rulebook does not repeat it.", check: true },
      ],
    },
  ],
};

/*
 * Settings you can change without touching the rest of the app.
 */
window.CONFIG = {
  appName: "Referee Rules Trainer",
  certificateTitle: "Apprentice Referee",

  // Final certification test
  testQuestionCount: 25,   // questions drawn at random for each attempt
  testPassMark: 0.8,       // 80% to pass

  // Section practice quizzes
  sectionPassMark: 0.8,    // 80% on a section quiz marks it as passed

  // If true, every section quiz must be passed before the final test unlocks.
  requireSectionsBeforeTest: true,

  // Link shown for the official rules
  officialRulesUrl: "https://www.nagafighter.com/",
};

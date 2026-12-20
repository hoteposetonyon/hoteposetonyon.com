export type WritingWork = {
  slug: string;
  number: string;
  title: string;
  category: string;
  description: string;
  focus: string;
  file: string;
};

export const writingWorks: WritingWork[] = [
  {
    slug: "jungle-justice",
    number: "01",
    title: "Jungle Justice: A Legitimate Response to Institutional Failure or a Violation of Fundamental Human Rights?",
    category: "Argumentative essay",
    description: "An examination of mob justice in Nigeria, the failures that help sustain it, and its conflict with due process and fundamental human rights.",
    focus: "Human rights · Justice · Nigeria",
    file: "jungle-justice",
  },
  {
    slug: "evolution-of-advertising",
    number: "02",
    title: "The Evolution of Advertising",
    category: "Academic writing · Advertising",
    description: "A study of how advertising has developed and adapted, presented as coursework for Introduction to Advertising (MCM 105).",
    focus: "Advertising · Media · Communication",
    file: "evolution-of-advertising",
  },
  {
    slug: "nigerian-youths-political-apathy",
    number: "04",
    title: "Nigerian Youths and Political Apathy: Lessons to Be Learned from Serbia Youths",
    category: "Political commentary",
    description: "A reflection on youth participation in Nigerian politics, the barriers that discourage involvement, and lessons drawn from youth movements in Serbia.",
    focus: "Youth · Politics · Civic participation",
    file: "nigerian-youths-political-apathy",
  },
  {
    slug: "the-three-princes-of-cyprus",
    number: "06",
    title: "The Tale of the Three Princes of Cyprus",
    category: "Fiction · Short story",
    description: "A fictional tale of three princes tested on their skills, judgement and readiness to lead, with Vincent's journey at its centre.",
    focus: "Fiction · Leadership · Character",
    file: "the-three-princes-of-cyprus",
  },
];

// Public builds keep both features off. Archived QA can opt in to exercise
// the retained components without publishing its build.
export const questionPracticeEnabled = import.meta.env.SITE_QUESTION_PRACTICE === 'true';
export const advertisingEnabled = import.meta.env.SITE_ADVERTISING === 'true';

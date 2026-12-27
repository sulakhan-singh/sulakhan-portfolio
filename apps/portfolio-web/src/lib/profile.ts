export const profile = {
  name: 'Sulakhan Singh',
  resume: process.env.NEXT_PUBLIC_RESUME_URL || '',
  title: 'QA Automation Engineer',
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || '',
  github: process.env.NEXT_PUBLIC_GITHUB_URL || 'https://github.com/sulakhan-singh',
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || '',
  company: 'Chetu Inc.',
  period: 'October 2025 – Present',
};
export const certifications = [
  ['Oracle Agentic AI', 'Oracle'],
  ['Playwright Automation Using Python, Pytest, Jenkins and AI', 'Udemy'],
  ['GitHub Copilot', 'Microsoft'],
  ['Anthropic Claude', 'Anthropic'],
  ['QA + AI', 'Chetu Inc.'],
  ['Java Basic', 'HackerRank'],
];
export const responsibilities = [
  'Web application automation using Playwright and Python',
  'Test scenario development with Pytest',
  'Functional, regression and end-to-end workflow validation',
  'API testing and response verification',
  'Defect identification, reporting and collaboration with development teams',
  'Exploration of AI-assisted quality engineering workflows',
];
export const skillGroups = [
  {name:'Automation', level:'Practice & foundations', items:['Playwright','Python','Pytest','Page Object Model','Fixtures','Data-driven testing','Parallel execution','Selenium (basic)']},
  {name:'API & performance', level:'Practice & foundations', items:['REST APIs','Postman','HTTP response validation','JSON validation','JMeter']},
  {name:'Agentic AI', level:'Currently exploring', items:['Agentic AI','MCP','Playwright MCP','LLM testing','AI agents','Prompt engineering','AI-assisted automation']},
  {name:'Java testing', level:'Tools to explore', items:['TestNG','JUnit','Rest Assured','Karate','Maven','Gradle']},
  {name:'Additional automation', level:'Tools to explore', items:['Cypress','WebdriverIO','Appium','Selenium Grid','Robot Framework','BrowserStack','Sauce Labs']},
  {name:'Test design & reporting', level:'Tools to explore', items:['Cucumber','Gherkin','Allure Report','Newman','Swagger / OpenAPI','Jira','Zephyr']},
  {name:'Performance testing', level:'Tools to explore', items:['k6','Gatling']},
  {name:'Programming', level:'Practice & foundations', items:['Python','JavaScript','Java (basic)','SQL']},
  {name:'Tools', level:'Practice & foundations', items:['Git','GitHub','VS Code','Jenkins','GitHub Actions']},
];


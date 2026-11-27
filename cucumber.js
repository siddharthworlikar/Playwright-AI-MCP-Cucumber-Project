module.exports = {
  default: {
    requireModule: ['ts-node/register'],
    require: ['support/**/*.ts', 'step-definitions/**/*.ts'],
    format: ['progress', 'json:reports/cucumber-report.json'],
    publishQuiet: true
  }
};

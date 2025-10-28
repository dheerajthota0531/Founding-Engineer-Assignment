import { Question } from '@/types'

const categories = ['React', 'TypeScript', 'Next.js', 'Node.js', 'JavaScript', 'CSS', 'HTML', 'Web Development', 'Frontend', 'Backend', 'Database', 'API', 'Testing', 'DevOps', 'UI/UX']

const tags = [
  'react', 'typescript', 'nextjs', 'nodejs', 'javascript', 'css', 'html', 'web-development',
  'frontend', 'backend', 'database', 'api', 'testing', 'devops', 'ui-ux', 'performance',
  'optimization', 'security', 'authentication', 'authorization', 'state-management',
  'routing', 'components', 'hooks', 'context', 'redux', 'mobx', 'graphql', 'rest',
  'mongodb', 'postgresql', 'mysql', 'redis', 'docker', 'kubernetes', 'aws', 'azure',
  'firebase', 'vercel', 'netlify', 'github', 'git', 'ci-cd', 'jest', 'cypress',
  'webpack', 'vite', 'eslint', 'prettier', 'tailwind', 'bootstrap', 'material-ui',
  'styled-components', 'emotion', 'sass', 'less', 'stylus', 'webpack', 'rollup',
  'parcel', 'babel', 'typescript', 'flow', 'es6', 'es2015', 'es2016', 'es2017',
  'es2018', 'es2019', 'es2020', 'es2021', 'es2022', 'async-await', 'promises',
  'generators', 'iterators', 'modules', 'imports', 'exports', 'commonjs', 'amd',
  'umd', 'systemjs', 'requirejs', 'lodash', 'moment', 'dayjs', 'axios', 'fetch',
  'xhr', 'websockets', 'socket-io', 'server-sent-events', 'web-workers',
  'service-workers', 'pwa', 'offline', 'caching', 'local-storage', 'session-storage',
  'indexeddb', 'websql', 'cookies', 'jwt', 'oauth', 'openid', 'saml', 'ldap',
  'rbac', 'abac', 'cors', 'csrf', 'xss', 'sql-injection', 'csrf-protection',
  'content-security-policy', 'helmet', 'express', 'koa', 'fastify', 'hapi',
  'sails', 'loopback', 'nest', 'adonis', 'feathers', 'strapi', 'ghost', 'keystone',
  'prisma', 'sequelize', 'mongoose', 'typeorm', 'knex', 'bookshelf', 'waterline',
  'dataloader', 'apollo', 'relay', 'urql', 'swr', 'react-query', 'tanstack-query',
  'zustand', 'jotai', 'valtio', 'recoil', 'effector', 'mobx-state-tree', 'immer',
  'ramda', 'fp-ts', 'lodash-fp', 'rxjs', 'most', 'bacon', 'kefir', 'flyd',
  'highland', 'mithril', 'preact', 'inferno', 'lit', 'stencil', 'svelte', 'vue',
  'angular', 'ember', 'backbone', 'knockout', 'jquery', 'd3', 'chartjs', 'plotly',
  'recharts', 'victory', 'nivo', 'vis', 'cytoscape', 'sigma', 'cola', 'dagre',
  'elkjs', 'yfiles', 'ogdf', 'graphviz', 'mermaid', 'plantuml', 'drawio',
  'figma', 'sketch', 'adobe-xd', 'invision', 'marvel', 'principle', 'framer',
  'origami', 'proto', 'axure', 'balsamiq', 'wireframe', 'mockup', 'prototype',
  'user-research', 'usability-testing', 'a-b-testing', 'analytics', 'gtm',
  'mixpanel', 'amplitude', 'hotjar', 'fullstory', 'logrocket', 'sentry',
  'bugsnag', 'rollbar', 'airbrake', 'honeybadger', 'raygun', 'newrelic',
  'datadog', 'splunk', 'elastic', 'kibana', 'grafana', 'prometheus',
  'jaeger', 'zipkin', 'opentelemetry', 'winston', 'bunyan', 'pino',
  'morgan', 'helmet', 'cors', 'compression', 'express-rate-limit',
  'express-validator', 'joi', 'yup', 'zod', 'class-validator',
  'class-transformer', 'reflect-metadata', 'decorators', 'metadata',
  'dependency-injection', 'inversify', 'tsyringe', 'awilix', 'bottlejs'
]

const generateMockQuestions = (): Question[] => {
  const questions: Question[] = []
  
  for (let i = 1; i <= 1000; i++) {
    const category = categories[Math.floor(Math.random() * categories.length)]
    const questionTags = tags.sort(() => 0.5 - Math.random()).slice(0, Math.floor(Math.random() * 5) + 1)
    
    const questionTemplates = [
      `What is ${category} and how does it work?`,
      `How to implement ${category} best practices?`,
      `What are the benefits of using ${category}?`,
      `How to optimize ${category} performance?`,
      `What are common ${category} pitfalls to avoid?`,
      `How to debug ${category} issues?`,
      `What are the latest ${category} features?`,
      `How to migrate from old ${category} to new version?`,
      `What are ${category} design patterns?`,
      `How to test ${category} applications?`
    ]
    
    const title = questionTemplates[Math.floor(Math.random() * questionTemplates.length)]
    const content = `This is a comprehensive guide about ${category}. It covers all the essential concepts, best practices, and implementation details you need to know. ${category} is a powerful technology that can help you build better applications.`
    
    const createdAt = new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString()
    const updatedAt = createdAt
    
    questions.push({
      id: i.toString(),
      title,
      content,
      category,
      tags: questionTags,
      createdAt,
      updatedAt
    })
  }
  
  return questions
}

export const mockQuestions = generateMockQuestions()

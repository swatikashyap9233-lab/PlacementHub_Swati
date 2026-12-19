import { buildSchema } from 'graphql';

const schema = buildSchema(`
  type User {
    id: ID!
    name: String!
    email: String!
    role: String!
    rollNumber: String
    branch: String
    cgpa: Float
    backlogs: Int
    skills: [String!]!
    resumeLink: String
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  type Job {
    id: ID!
    company: String!
    role: String!
    jobType: String!
    salary: String!
    location: String!
    minCgpa: Float!
    allowedBranches: [String!]!
    maxBacklogs: Int!
    deadline: String
    description: String
  }

  type Application {
    id: ID!
    job: Job!
    status: String!
    appliedAt: String!
  }

  type Query {
    me: User
    jobs: [Job!]!
    myApplications: [Application!]!
  }

  type Mutation {
    register(name: String!, email: String!, password: String!, role: String): AuthPayload!
    login(email: String!, password: String!): AuthPayload!
    updateProfile(
      name: String!
      rollNumber: String
      branch: String
      cgpa: Float
      backlogs: Int
      skills: [String!]
      resumeLink: String
    ): User!
    applyToJob(jobId: ID!): Application!
    withdrawApplication(applicationId: ID!): Boolean!
    createJob(
      company: String!
      role: String!
      jobType: String!
      salary: String!
      location: String!
      minCgpa: Float!
      allowedBranches: [String!]!
      maxBacklogs: Int!
      deadline: String
      description: String
    ): Job!
    deleteJob(jobId: ID!): Boolean!
  }
`);

export default schema;

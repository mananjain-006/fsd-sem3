
const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const app = express();

// GraphQL Schema
const schema = buildSchema(`
    type Student {
        id: ID
        name: String
        age: Int
        course: String
    }

    type Query {
        students: [Student]
    }
`);

// Sample student data
const students = [
    { id: 1, name: "Rahul", age: 21, course: "B.Tech" },
    { id: 2, name: "Priya", age: 20, course: "BCA" },
    { id: 3, name: "Amit", age: 22, course: "B.Tech" }
];

// Resolver
const root = {
    students: () => students
};

// GraphQL endpoint
app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

app.listen(4000, () => {
    console.log('Server running at http://localhost:4000/graphql');
});


const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const app = express();

const schema = buildSchema(`
    type Student {
        id: ID
        name: String
        age: Int
        course: String
    }

    type Query {
        students: [Student]
        student(id: ID!): Student
    }

    type Mutation {
        addStudent(name: String!, age: Int!, course: String!): Student
    }
`);

const students = [
    { id: 1, name: "Rahul", age: 21, course: "B.Tech" },
    { id: 2, name: "Priya", age: 20, course: "BCA" },
    { id: 3, name: "Amit", age: 22, course: "B.Tech" }
];

const root = {
    students: () => students,

    student: ({ id }) => {
        return students.find(s => s.id == id);
    },

    addStudent: ({ name, age, course }) => {
        const newStudent = {
            id: students.length + 1,
            name,
            age,
            course
        };

        students.push(newStudent);
        return newStudent;
    }
};

app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

app.listen(4000, () => {
    console.log('Server running at http://localhost:4000/graphql');
});

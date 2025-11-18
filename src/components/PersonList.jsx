import React, { Component } from 'react';
import axios from 'axios';
import { Card, Container, Row, Col, Spinner, Alert } from 'react-bootstrap';

export default class PersonList extends Component {
    state = {
        persons: [],
        loading: true,
        error: null
    };

    componentDidMount() {
        axios.get('https://randomuser.me/api/?results=10')
            .then(res => {
                const persons = res.data.results;
                this.setState({ persons, loading: false });
            })
            .catch(err => {
                this.setState({ error: err.message, loading: false });
            });
    }

    render() {
        const { persons, loading, error } = this.state;

        if (loading) {
            return (
                <Container className="mt-4 text-center">
                    <Spinner animation="border" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </Spinner>
                </Container>
            );
        }

        if (error) {
            return (
                <Container className="mt-4">
                    <Alert variant="danger">
                        <Alert.Heading>Error loading users</Alert.Heading>
                        <p>{error}</p>
                    </Alert>
                </Container>
            );
        }

        return (
            <Container className="mt-4">
                <Row>
                    {persons.map((item) => (
                        <Col md={4} key={item.login.uuid} className="mb-3">
                            <Card>
                                <Card.Img variant="top" src={item.picture.large} alt={`${item.name.first} ${item.name.last}`} />
                                <Card.Body>
                                    <Card.Title>
                                        {item.name.first} {item.name.last}
                                    </Card.Title>
                                    <Card.Text>
                                        Email: {item.email}
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Container>
        );
    }
}


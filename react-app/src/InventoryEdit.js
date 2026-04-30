import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import { Button, Container, Form, FormGroup, Input, Label } from 'reactstrap';
import AppNavbar from './Navbar';

class InventoryEdit extends Component {
    emptyInventory = {
        prodname: '',
        qty: '',
        price: '',
        status: ''
    };

    constructor(props) {
        super(props);
        this.state = {
            item: this.emptyInventory
        };
    }

    async componentDidMount() {
        if (this.props.match.params.id !== 'new') {
            const inventory =
                await (await fetch(`/api/inventory/${this.props.match.params.id}`)).json();
            this.setState({ item: inventory });
        }
    }

    handleInputChange = (event) => {
        const { name, value } = event.target;
        let item = { ...this.state.item };
        item[name] = value;
        this.setState({ item });
    }

    handleSubmit = async (event) => {
        event.preventDefault();
        const { item } = this.state;

        if (item._id) {
            await fetch('/api/inventory', {
                method: 'PUT',
                headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
                body: JSON.stringify(item)
            });
        } else {
            await fetch('/api/inventory', {
                method: 'POST',
                headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
                body: JSON.stringify(item)
            });
        }
        this.props.history.push('/inventories');
    }

    render() {
        const { item } = this.state;
        const title = item._id ? 'Edit Inventory' : 'Add Inventory';

        return (
            <div>
                <AppNavbar />
                <Container>
                    <h2>{title}</h2>
                    <Form onSubmit={this.handleSubmit}>
                        <FormGroup>
                            <Label for="prodname">Product Name</Label>
                            <Input type="text" name="prodname" id="prodname"
                                value={item.prodname || ''}
                                onChange={this.handleInputChange} />
                        </FormGroup>
                        <FormGroup>
                            <Label for="qty">Quantity</Label>
                            <Input type="text" name="qty" id="qty"
                                value={item.qty || ''}
                                onChange={this.handleInputChange} />
                        </FormGroup>
                        <FormGroup>
                            <Label for="price">Price</Label>
                            <Input type="text" name="price" id="price"
                                value={item.price || ''}
                                onChange={this.handleInputChange} />
                        </FormGroup>
                        <FormGroup>
                            <Label for="status">Status</Label>
                            <Input type="text" name="status" id="status"
                                value={item.status || ''}
                                onChange={this.handleInputChange} />
                        </FormGroup>
                        <FormGroup>
                            <Button color="primary" type="submit">Save</Button>{' '}
                            <Button color="secondary" tag={Link} to="/inventories">Cancel</Button>
                        </FormGroup>
                    </Form>
                </Container>
            </div>
        );
    }
}

export default InventoryEdit;

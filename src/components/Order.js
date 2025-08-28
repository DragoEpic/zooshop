import React, { Component } from 'react'
import { AiOutlineClose } from "react-icons/ai";

export class Order extends Component {
    render() {
        return (
            <div className='item'>
                <img
                    className="cart-img"
                    src={"/img/" + this.props.item.img}
                    alt={this.props.item.title}
                />
                <h2>{this.props.item.title}</h2>
                <b>{this.props.item.price} грн</b>
                <AiOutlineClose
                    className='delete-icon'
                    onClick={() => this.props.onDelete(this.props.item.id)}
                />
            </div>
        )
    }
}

export default Order

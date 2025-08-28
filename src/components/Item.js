import React, { Component } from "react";

export class Item extends Component {
    render() {
        const { img, title, desc, price } = this.props.item;
        const imageSrc = img.startsWith('/') ? img : `/img/${img}`;

        return (
            <div className='item'>
                <img
                    src={imageSrc}
                    alt={title}
                    onClick={() => this.props.onShowItem(this.props.item)}
                />
                <h2>{title}</h2>
                <p>{desc}</p>
                <b>{price} грн</b>
                <div className='add-to-cart' onClick={() => this.props.onAdd(this.props.item)}>Купити</div>
            </div>
        );
    }
}

export default Item;

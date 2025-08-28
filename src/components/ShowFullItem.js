import React, { Component } from 'react';

export class ShowFullItem extends Component {
    render() {
        const { item, onShowItem, onAdd } = this.props;

        return (
            <div className='modal-overlay' onClick={() => onShowItem(null)}>
                <div className='modal-content' onClick={(e) => e.stopPropagation()}>
                    <button className="close-button" onClick={() => onShowItem(null)}>×</button>

                    <div className="modal-body">
                        <div className="left-side">
                            <img src={"/img/" + item.img} alt={item.title} />
                            <h2>{item.title}</h2>
                            <p>{item.desc}</p>
                            <b>{item.price} грн</b>
                            <div className='add-to-cart' onClick={() => onAdd(item)}>Купити</div>
                        </div>

                        <div className="right-side">
                            <h3>Опис товару</h3>
                            <p>{item.shortDesc}</p>
                            <h3>Характеристики</h3>
                            <ul>
                                {item.characteristics && item.characteristics.map((char, index) => (
                                    <li key={index}>{char}</li>
                                ))}
                            </ul>

                            <div className='delivery-options'>
                                <h3>Доставка по всій Україні</h3>
                                <ul>
                                    <li>Нова пошта — від 50 грн</li>
                                    <li>Укрпошта — від 30 грн</li>
                                    <li>Justin — від 40 грн</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }
}

export default ShowFullItem;

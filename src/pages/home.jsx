import React from 'react'
import products from '../mock/products'
import Card from '../components/card'

const home = () => {

    return (
        <div className='p-5 flex justify-between'>

            {
                products.map((product) => (
                    <Card key={product.id} title={product.title} price={product.price} detail={product.detail} id={product.id} img={product.img} />
                ))
            }

        </div>
    )
}

export default home
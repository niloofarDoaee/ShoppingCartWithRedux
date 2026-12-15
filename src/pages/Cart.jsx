import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router";
import { clearCart, decrement, increment, removeFromCart } from "../redux/cartSlice";

function Cart() {
    const items = useSelector((state) => state.cart.items);
    const dispatch = useDispatch();

    if (items.length == 0) {
        return (
            <div className="container mx-auto mt-15 px-4 sm:px-6 lg:px-8">
                <div className="text-center space-y-5">
                    <i className="bi bi-bag-x-fill text-8xl text-gray-800 transition hover:text-gray-800/85"></i>
                    <h1 className="text-xl mt-2">Cart is Empty</h1>
                    <Link
                        to="/products"
                        className="cursor-pointer rounded-sm border border-indigo-600 bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-transparent hover:text-indigo-600 focus:ring-3 focus:outline-hidden"
                    >
                        Products
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto mt-15 px-4 sm:px-6 lg:px-8">
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y-2 divide-gray-200">
                    <thead className="ltr:text-left rtl:text-right">
                        <tr className="*:font-medium *:text-gray-900">
                            <th className="px-3 py-2 whitespace-nowrap">
                                Product
                            </th>
                            <th className="px-3 py-2 whitespace-nowrap">
                                Price
                            </th>
                            <th className="px-3 py-2 whitespace-nowrap">
                                Quantity
                            </th>
                            <th className="px-3 py-2 whitespace-nowrap">
                                Subtotal
                            </th>
                            <th className="px-3 py-2 whitespace-nowrap">
                                Action
                            </th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-200 *:even:bg-gray-50">
                        {items.map((product) => (
                            <tr
                                key={product.id}
                                className="*:text-gray-900 *:first:font-medium"
                            >
                                <td className="px-3 py-2 whitespace-nowrap">
                                    <div className="flex gap-x-4">
                                        <img
                                            src={product.image}
                                            alt=""
                                            className="aspect-square size-20 rounded-sm object-cover"
                                        />
                                        <div>
                                            <h1 className="font-bold">
                                                {product.name}
                                            </h1>
                                            <p>{product.description}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-3 py-2 whitespace-nowrap">
                                   ${product.price}
                                </td>
                                <td className="px-3 py-2 whitespace-nowrap">
                                    <div className="flex items-center gap-x-3">
                                        <button onClick={() => dispatch(decrement(product.id))} className="cursor-pointer rounded-sm border border-gray-700 bg-gray-700 px-2 py-0.25 text-lg font-medium text-white focus:ring-3 focus:outline-hidden">
                                            -
                                        </button>
                                        <p>{product.qty}</p>
                                        <button onClick={() => dispatch(increment(product.id))} className="cursor-pointer rounded-sm border border-gray-700 bg-gray-700 px-2 py-0.25 text-lg font-medium text-white focus:ring-3 focus:outline-hidden">
                                            +
                                        </button>
                                    </div>
                                </td>
                                <td className="px-3 py-2 whitespace-nowrap">
                                    ${product.price * product.qty}
                                </td>
                                <td className="px-3 py-2 whitespace-nowrap">
                                    <button onClick={() => dispatch(removeFromCart(product.id))} className="cursor-pointer rounded-sm border border-red-600 bg-red-600 px-3 py-1 text-sm font-medium text-white hover:bg-transparent hover:text-red-600 focus:ring-3 focus:outline-hidden">
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <hr />

                <div className="mt-5 flex justify-between items-center">
                    <button onClick={() => dispatch(clearCart())} className="cursor-pointer rounded-sm border border-gray-800 bg-gray-800 px-4 py-2 text-sm font-medium text-white focus:ring-3 focus:outline-hidden">
                        Clear Cart
                    </button>
                    <h1 className="text-xl font-bold">
                        Total:
                        ${items.reduce((total, product) => {
                            return total + product.price * product.qty;
                        }, 0)}
                    </h1>
                </div>
            </div>
        </div>
    );
}

export default Cart;

import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../store/store';

function ReduxTest() {
    const productList = useSelector((state: RootState) => state.products.items);
    const cartCount = useSelector((state: RootState) => state.cart.count);
    const dispatch = useDispatch();

    const addNewProduct = () => {
        dispatch({ type: 'ADD_PRODUCT', payload: 'Smart Watch ' + (productList.length + 1) });
    };

    const addToCart = () => {
        dispatch({ type: 'ADD_TO_CART' });
    };

    return (
        <div style={styles.container}>
            {/* Header / Navbar */}
            <header style={styles.header}>
                <h2 style={{ margin: 0 }}>🛍️ Redux Shop</h2>
                <div style={styles.cartBadge}>
                    <span>🛒 Cart: </span>
                    <span style={styles.count}>{cartCount}</span>
                </div>
            </header>

            {/* Main Content Grid */}
            <div style={styles.grid}>

                {/* Product List Section */}
                <div style={styles.card}>
                    <h3>Available Products</h3>
                    <div style={styles.productList}>
                        {productList.map((item: string, index: number) => (
                            <div key={index} style={styles.productItem}>
                                <span>{item}</span>
                                <button onClick={addToCart} style={styles.addButton}>
                                    + Add
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Admin / Actions Section */}
                <div style={styles.card}>
                    <h3>Admin Panel</h3>
                    <p style={{ color: '#888', fontSize: '0.9rem' }}>
                        Simulate adding new inventory to the global store.
                    </p>
                    <button onClick={addNewProduct} style={styles.primaryButton}>
                        ✨ Add New Product
                    </button>
                </div>
            </div>
        </div>
    );
}

const styles = {
    container: {
        maxWidth: '800px',
        margin: '0 auto',
        padding: '20px',
        color: '#fff',
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '15px 20px',
        backgroundColor: '#333',
        borderRadius: '12px',
        marginBottom: '20px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
    },
    cartBadge: {
        backgroundColor: '#444',
        padding: '8px 15px',
        borderRadius: '20px',
        fontWeight: 'bold' as const,
        border: '1px solid #555',
    },
    count: {
        color: '#646cff',
        marginLeft: '5px',
        fontSize: '1.2rem',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '20px',
    },
    card: {
        backgroundColor: '#2a2a2a',
        padding: '20px',
        borderRadius: '12px',
        border: '1px solid #3a3a3a',
    },
    productList: {
        display: 'flex',
        flexDirection: 'column' as const,
        gap: '10px',
        marginTop: '15px',
    },
    productItem: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#333',
        padding: '10px 15px',
        borderRadius: '8px',
    },
    addButton: {
        padding: '5px 10px',
        fontSize: '0.8rem',
        backgroundColor: '#444',
    },
    primaryButton: {
        width: '100%',
        marginTop: '10px',
        backgroundColor: '#646cff',
        color: 'white',
        border: 'none',
    }
};

export default ReduxTest;
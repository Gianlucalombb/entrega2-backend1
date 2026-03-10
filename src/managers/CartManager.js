import fs from "fs/promises";

export default class CartManager {
    constructor(path) {
        this.path = path;
    }

    async getCarts() {
        try {
            const data = await fs.readFile(this.path, "utf-8");
            return JSON.parse(data);
        } catch (error) {
            return [];
        }
    }

    async createCart() {
        const carts = await this.getCarts();

        const newId =
            carts.length > 0
                ? Math.max(...carts.map((c) => Number(c.id))) + 1
                : 1;

        const newCart = {
            id: newId,
            products: []
        };

        carts.push(newCart);
        await fs.writeFile(this.path, JSON.stringify(carts, null, 2));

        return newCart;
    }

    async getCartById(id) {
        const carts = await this.getCarts();
        return carts.find((c) => String(c.id) === String(id));
    }

    async addProductToCart(cid, pid) {
        const carts = await this.getCarts();
        const cartIndex = carts.findIndex((c) => String(c.id) === String(cid));

        if (cartIndex === -1) return null;

        const productInCart = carts[cartIndex].products.find(
            (p) => String(p.product) === String(pid)
        );

        if (productInCart) {
            productInCart.quantity += 1;
        } else {
            carts[cartIndex].products.push({
                product: pid,
                quantity: 1
            });
        }

        await fs.writeFile(this.path, JSON.stringify(carts, null, 2));
        return carts[cartIndex];
    }
}
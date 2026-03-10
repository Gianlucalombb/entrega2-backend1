import fs from "fs/promises";

export default class ProductManager {
    constructor(path) {
        this.path = path;
    }

    async getProducts() {
        try {
            const data = await fs.readFile(this.path, "utf-8");
            return JSON.parse(data);
        } catch (error) {
            return [];
        }
    }

    async getProductById(id) {
        const products = await this.getProducts();
        return products.find((p) => String(p.id) === String(id));
    }

    async addProduct(product) {
        const products = await this.getProducts();

        const newId =
            products.length > 0
                ? Math.max(...products.map((p) => Number(p.id))) + 1
                : 1;

        const newProduct = {
            id: newId,
            title: product.title,
            description: product.description,
            code: product.code,
            price: Number(product.price),
            status: product.status ?? true,
            stock: Number(product.stock),
            category: product.category,
            thumbnails: product.thumbnails || []
        };

        products.push(newProduct);
        await fs.writeFile(this.path, JSON.stringify(products, null, 2));

        return newProduct;
    }

    async updateProduct(id, updatedFields) {
        const products = await this.getProducts();
        const index = products.findIndex((p) => String(p.id) === String(id));

        if (index === -1) return null;

        const oldProduct = products[index];

        products[index] = {
            ...oldProduct,
            ...updatedFields,
            id: oldProduct.id
        };

        await fs.writeFile(this.path, JSON.stringify(products, null, 2));
        return products[index];
    }

    async deleteProduct(id) {
        const products = await this.getProducts();
        const filteredProducts = products.filter((p) => String(p.id) !== String(id));

        if (products.length === filteredProducts.length) return false;

        await fs.writeFile(this.path, JSON.stringify(filteredProducts, null, 2));
        return true;
    }
}
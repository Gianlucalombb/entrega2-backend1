import express from "express";
import { engine } from "express-handlebars";
import { createServer } from "http";
import { Server } from "socket.io";

import productsRouter from "./routes/products.router.js";
import cartsRouter from "./routes/carts.router.js";
import viewsRouter from "./routes/views.router.js";
import ProductManager from "./managers/ProductManager.js";

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer);

const productManager = new ProductManager("./src/data/products.json");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("./src/public"));

app.engine("handlebars", engine());
app.set("view engine", "handlebars");
app.set("views", "./src/views");

app.use("/api/products", productsRouter);
app.use("/api/carts", cartsRouter);
app.use("/", viewsRouter);

io.on("connection", async (socket) => {
    console.log("Cliente conectado");

    const products = await productManager.getProducts();
    socket.emit("updateProducts", products);

    socket.on("addProduct", async (product) => {
        await productManager.addProduct(product);
        const updatedProducts = await productManager.getProducts();
        io.emit("updateProducts", updatedProducts);
    });

    socket.on("deleteProduct", async (pid) => {
        await productManager.deleteProduct(pid);
        const updatedProducts = await productManager.getProducts();
        io.emit("updateProducts", updatedProducts);
    });
});

httpServer.listen(8080, () => {
    console.log("Servidor escuchando en puerto 8080");
});
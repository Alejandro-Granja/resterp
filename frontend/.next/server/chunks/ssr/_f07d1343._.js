module.exports = [
"[project]/lib/api.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "api",
    ()=>api
]);
const API_BASE_URL = ("TURBOPACK compile-time value", "http://localhost:3000/api") || "http://localhost:3000/api";
class ApiClient {
    token = null;
    constructor(){
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
    }
    setToken(token) {
        this.token = token;
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
    }
    getToken() {
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        return this.token;
    }
    async request(endpoint, options = {}) {
        const url = `${API_BASE_URL}${endpoint}`;
        const headers = {
            "Content-Type": "application/json",
            ...options.headers
        };
        const token = this.getToken();
        if (token) {
            ;
            headers["Authorization"] = `Bearer ${token}`;
        }
        const response = await fetch(url, {
            ...options,
            headers
        });
        if (!response.ok) {
            const error = await response.json().catch(()=>({
                    message: "Error de conexión"
                }));
            throw new Error(error.message || `Error ${response.status}`);
        }
        return response.json();
    }
    // Auth
    async login(email, password) {
        const response = await this.request("/auth/login", {
            method: "POST",
            body: JSON.stringify({
                email,
                contrasena: password
            })
        });
        this.setToken(response.token);
        return response;
    }
    async register(data) {
        return this.request("/auth/register", {
            method: "POST",
            body: JSON.stringify(data)
        });
    }
    logout() {
        this.setToken(null);
    }
    // Productos
    async getProductos() {
        return this.request("/productos");
    }
    async getProducto(id) {
        return this.request(`/productos/${id}`);
    }
    async createProducto(data) {
        return this.request("/productos", {
            method: "POST",
            body: JSON.stringify(data)
        });
    }
    async updateProducto(id, data) {
        return this.request(`/productos/${id}`, {
            method: "PUT",
            body: JSON.stringify(data)
        });
    }
    async deleteProducto(id) {
        return this.request(`/productos/${id}`, {
            method: "DELETE"
        });
    }
    // Categorias
    async getCategorias() {
        return this.request("/categorias");
    }
    async createCategoria(data) {
        return this.request("/categorias", {
            method: "POST",
            body: JSON.stringify(data)
        });
    }
    async updateCategoria(id, data) {
        return this.request(`/categorias/${id}`, {
            method: "PUT",
            body: JSON.stringify(data)
        });
    }
    async deleteCategoria(id) {
        return this.request(`/categorias/${id}`, {
            method: "DELETE"
        });
    }
    // Ventas
    async getVentas() {
        return this.request("/ventas");
    }
    async getVenta(id) {
        return this.request(`/ventas/${id}`);
    }
    async createVenta(data) {
        return this.request("/ventas", {
            method: "POST",
            body: JSON.stringify(data)
        });
    }
    // Pedidos
    async getPedidos() {
        return this.request("/pedidos");
    }
    async getPedido(id) {
        return this.request(`/pedidos/${id}`);
    }
    async createPedido(data) {
        return this.request("/pedidos", {
            method: "POST",
            body: JSON.stringify(data)
        });
    }
    async updatePedidoEstado(id, estado) {
        return this.request(`/pedidos/${id}`, {
            method: "PUT",
            body: JSON.stringify({
                estado
            })
        });
    }
    // Mesas
    async getMesas() {
        return this.request("/mesas");
    }
    async getMesa(id) {
        return this.request(`/mesas/${id}`);
    }
    async createMesa(data) {
        return this.request("/mesas", {
            method: "POST",
            body: JSON.stringify(data)
        });
    }
    async updateMesa(id, data) {
        return this.request(`/mesas/${id}`, {
            method: "PUT",
            body: JSON.stringify(data)
        });
    }
    async deleteMesa(id) {
        return this.request(`/mesas/${id}`, {
            method: "DELETE"
        });
    }
    // Empleados
    async getEmpleados() {
        return this.request("/empleados");
    }
    async getEmpleado(id) {
        return this.request(`/empleados/${id}`);
    }
    async createEmpleado(data) {
        return this.request("/empleados", {
            method: "POST",
            body: JSON.stringify(data)
        });
    }
    async updateEmpleado(id, data) {
        return this.request(`/empleados/${id}`, {
            method: "PUT",
            body: JSON.stringify(data)
        });
    }
    async deleteEmpleado(id) {
        return this.request(`/empleados/${id}`, {
            method: "DELETE"
        });
    }
    // Clientes
    async getClientes() {
        return this.request("/clientes");
    }
    async getCliente(id) {
        return this.request(`/clientes/${id}`);
    }
    async createCliente(data) {
        return this.request("/clientes", {
            method: "POST",
            body: JSON.stringify(data)
        });
    }
    async updateCliente(id, data) {
        return this.request(`/clientes/${id}`, {
            method: "PUT",
            body: JSON.stringify(data)
        });
    }
    async deleteCliente(id) {
        return this.request(`/clientes/${id}`, {
            method: "DELETE"
        });
    }
    // Proveedores
    async getProveedores() {
        return this.request("/proveedores");
    }
    async createProveedor(data) {
        return this.request("/proveedores", {
            method: "POST",
            body: JSON.stringify(data)
        });
    }
    async updateProveedor(id, data) {
        return this.request(`/proveedores/${id}`, {
            method: "PUT",
            body: JSON.stringify(data)
        });
    }
    async deleteProveedor(id) {
        return this.request(`/proveedores/${id}`, {
            method: "DELETE"
        });
    }
    // Compras
    async getCompras() {
        return this.request("/compras");
    }
    async createCompra(data) {
        return this.request("/compras", {
            method: "POST",
            body: JSON.stringify(data)
        });
    }
    // Inventario
    async getInventario() {
        return this.request("/inventario");
    }
    async updateInventario(id, data) {
        return this.request(`/inventario/${id}`, {
            method: "PUT",
            body: JSON.stringify(data)
        });
    }
    // Usuarios
    async getUsuarios() {
        return this.request("/usuarios");
    }
    async createUsuario(data) {
        return this.request("/usuarios", {
            method: "POST",
            body: JSON.stringify(data)
        });
    }
    async updateUsuario(id, data) {
        return this.request(`/usuarios/${id}`, {
            method: "PUT",
            body: JSON.stringify(data)
        });
    }
    async deleteUsuario(id) {
        return this.request(`/usuarios/${id}`, {
            method: "DELETE"
        });
    }
    // Pagos Empleados
    async getPagosEmpleados() {
        return this.request("/pagos-empleados");
    }
    async createPagoEmpleado(data) {
        return this.request("/pagos-empleados", {
            method: "POST",
            body: JSON.stringify(data)
        });
    }
}
const api = new ApiClient();
}),
"[project]/lib/auth-context.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AuthProvider",
    ()=>AuthProvider,
    "useAuth",
    ()=>useAuth
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
const AuthContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function AuthProvider({ children }) {
    const [user, setUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        // Check if user is already logged in
        const token = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["api"].getToken();
        if (token) {
            // For now, we'll decode the token to get user info
            // In production, you might want to validate with the server
            try {
                const payload = JSON.parse(atob(token.split(".")[1]));
                setUser({
                    id_usuarios: payload.id,
                    nombre: payload.nombre || "Usuario",
                    email: payload.email || "",
                    rol: payload.rol || "usuario"
                });
            } catch  {
                __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["api"].logout();
            }
        }
        setIsLoading(false);
    }, []);
    const login = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async (email, password)=>{
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["api"].login(email, password);
        setUser(response.usuario);
    }, []);
    const logout = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["api"].logout();
        setUser(null);
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(AuthContext.Provider, {
        value: {
            user,
            isLoading,
            login,
            logout,
            isAuthenticated: !!user
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/lib/auth-context.tsx",
        lineNumber: 52,
        columnNumber: 5
    }, this);
}
function useAuth() {
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
}),
"[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)").vendored['react-ssr'].ReactJsxDevRuntime; //# sourceMappingURL=react-jsx-dev-runtime.js.map
}),
];

//# sourceMappingURL=_f07d1343._.js.map
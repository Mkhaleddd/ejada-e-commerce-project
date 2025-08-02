import axios from "axios";
import { useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";
const BASE_URL = "https://68831a3921fa24876a9ca804.mockapi.io";
export const getAllProducts = async () => {
    try {
        const res = await axios.get(`${BASE_URL}/products`);
        return res.data;
    }
    catch (err) {
        console.error("Error fetching products:", err);
        return [];
    }
};
export const useProducts = () => {
    return (useSuspenseQuery({
        queryKey: ["products"],
        queryFn: () => getAllProducts(),
    }));
};
export const useDeleteProduct = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (id) => {
            await axios.delete(`${BASE_URL}/products/${id}`);
        },
        onSuccess: () => {
            toast.success("Product deleted successfully");
            queryClient.invalidateQueries({ queryKey: ["products"] });
        },
        onError: () => {
            toast.error("Failed to delete product");
        },
    });
};
export const useAddProduct = () => {
    const queryClient = useQueryClient();
    return useMutation({ mutationFn: async (product) => {
            const res = await axios.post(`${BASE_URL}/products/`, product);
            return res.data;
        },
        onSuccess: () => {
            toast.success("product successfully added");
            queryClient.invalidateQueries({ queryKey: ["products"] });
        },
        onError: () => {
            toast.error("Failed to add product");
        }, });
};
export const useEditProduct = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async ({ id, ...data }) => {
            const res = await axios.put(`${BASE_URL}/products/${id}`, data);
            return res.data;
        },
        onSuccess: () => {
            toast.success("Product updated successfully");
            queryClient.invalidateQueries({ queryKey: ["products"] });
        },
        onError: () => {
            toast.error("Failed to update product");
        },
    });
};

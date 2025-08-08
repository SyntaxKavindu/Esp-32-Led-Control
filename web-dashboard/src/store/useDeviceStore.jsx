import { create } from "zustand";
import { axiosInstance } from "../lib/axios"
import toast from "react-hot-toast";

const useDeviceStore = create((set, get) => ({
    storeDevices: [],
    isLoadingDevices: false,
    isAddingDevices: false,

    // Device Functions
    getDevices: async () => {
        set({ isLoadingDevices: true });
        try {
            const response = await axiosInstance.get("/devices");
            set({ storeDevices: response.data });
        } catch (error) {
            console.error('Error fetching devices:', error);
            set({ isLoadingDevices: false });
        } finally {
            set({ isLoadingDevices: false });
        }
    },

    addDevices: async (data) => {
        set({ isAddingDevices: true });
        try {
            const response = await axiosInstance.post("/devices", data, {
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                }
            });
            set({ storeDevices: [...get().storeDevices, response.data] });
            toast.success('New Device added successfully');
        } catch (error) {
            console.error('Error adding device:', error);
            set({ isAddingDevices: false });
        } finally {
            set({ isAddingDevices: false });
        }
    },

    setDeviceStatus: async (id, title) => {
        try {
            const response = await axiosInstance.put(`/device/status/${id}`, null);
            set({
                storeDevices: get().storeDevices.filter((device) => {
                    if (device.id == id) {
                        device.status = response.data.status;
                        return device;
                    }
                    return device;
                })
            });
            toast.success(`${title} turned ${response.data.status ? 'on' : 'off'}`);
        } catch (error) {
            console.error('Error setting device status:', error);
            toast.error('Failed to update device status');
        }
    },

    deleteAllDevices: () => { },
}));

export default useDeviceStore;
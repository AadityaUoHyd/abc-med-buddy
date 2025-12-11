import { configureStore } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import userSlice from '../redux/slices/userSlice'
import doctorsSlice from "./slices/doctorsSlice";
import appointmentSlice from "./slices/appoinmentSlice";

// Persist configuration for user slice
const persistConfig = {
  key: 'user',
  storage,
  whitelist: ['user', 'isAuthenticated'], // Only persist user and auth state
};

// Create persisted reducer
const persistedUserReducer = persistReducer(persistConfig, userSlice);

export const store = configureStore({
    reducer: {
        user: persistedUserReducer,
        doctors: doctorsSlice,
        appointment: appointmentSlice,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false,
        }),
});

export const persistor = persistStore(store);

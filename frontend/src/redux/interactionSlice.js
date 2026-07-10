import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  interactions: [],
  currentInteraction: null,
  loading: false,
  error: null,
};

const interactionSlice = createSlice({
  name: "interaction",
  initialState,
  reducers: {
    setInteractions: (state, action) => {
      state.interactions = action.payload;
    },

    setCurrentInteraction: (state, action) => {
      state.currentInteraction = action.payload;
    },

    addInteraction: (state, action) => {
      state.interactions.push(action.payload);
    },

    updateInteraction: (state, action) => {
      const index = state.interactions.findIndex(
        (item) => item.id === action.payload.id
      );

      if (index !== -1) {
        state.interactions[index] = action.payload;
      }
    },

    deleteInteraction: (state, action) => {
      state.interactions = state.interactions.filter(
        (item) => item.id !== action.payload
      );
    },

    setLoading: (state, action) => {
      state.loading = action.payload;
    },

    setError: (state, action) => {
      state.error = action.payload;
    },

    clearCurrentInteraction: (state) => {
      state.currentInteraction = null;
    },
  },
});

export const {
  setInteractions,
  setCurrentInteraction,
  addInteraction,
  updateInteraction,
  deleteInteraction,
  setLoading,
  setError,
  clearCurrentInteraction,
} = interactionSlice.actions;

export default interactionSlice.reducer;
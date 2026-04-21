import { configureStore } from "@reduxjs/toolkit";
import TaskReducer from "./features/task/taskSlice";
import UsersReducer from "./features/users/userSlice";
import EventCategoryReducer from "./features/eventCategory/eventCategorySlice";
import InvitedGroupReducer from "./features/invited/invitedGroup";
import InvitedReducer from "./features/invited/invitedSlice";
import NavBarReducer from "../components/navbarSlice";
import FooterReducer from "../components/footerSlice";
import EventDetailReducer from "./features/event/eventDetailSlice";
import TaskCategoryReducer from "./features/taskCategory/taskCategorySlice";
import EventReducer from "./features/event/eventSlice";

export const store = configureStore({
  reducer: {
    task: TaskReducer,
    users: UsersReducer,
    eventCategory: EventCategoryReducer,
    taskCategory: TaskCategoryReducer,
    invitedGroup: InvitedGroupReducer,
    invited: InvitedReducer,
    event: EventReducer,
    navbar: NavBarReducer,
    footer: FooterReducer,
    eventDetails: EventDetailReducer,
  },
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;

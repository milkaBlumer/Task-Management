import { EventCategory } from "./eventCategory";
import { User } from "./user";
import { Event } from "./event";
export interface UserEvent {
  id?: number;
  event?: Event;
  eventCategory?: EventCategory;
  user?: User;
}

import { EventCategory } from "./eventCategory";
import { Event } from "./event";

export interface EventName {
  id: number;
  event: Event;
  eventCategory: EventCategory;
}
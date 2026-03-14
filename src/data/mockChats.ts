import { Chat } from "../types/chat";

export const MOCK_CHATS: Chat[] = [
  {
    id: 1,
    name: "Anshita pawar",
    avatar: "https://picsum.photos/seed/user-1/100/100",
    active: true,
    isGroup: false,
    messages: [
      { id: 1, senderId: 1, text: "Hey! What do you think of this look for the gala?", time: "10:24 AM", type: "text" },
      { id: 2, senderId: 1, image: "o4.jpg", time: "10:25 AM", type: "image" },
      { id: 3, senderId: "me", text: "It's stunning! The silhouette is perfect.", time: "10:28 AM", type: "text" },
      { id: 4, senderId: "me", text: "Maybe add some subtle jewelry?", time: "10:28 AM", type: "text" },
      { id: 5, senderId: 1, text: "Good idea. I was thinking this bracelet.", time: "10:30 AM", type: "text" },
    ],
  },
  {
    id: 2,
    name: "Arti lodhi",
    avatar: "https://picsum.photos/seed/user-2/100/100",
    active: false,
    isGroup: false,
    messages: [
      { id: 1, senderId: 2, text: "Try it with the gold necklace.", time: "09:15 AM", type: "text" },
    ],
  },
  {
    id: 3,
    name: "astha kharwar",
    avatar: "https://picsum.photos/seed/user-3/100/100",
    active: true,
    isGroup: false,
    messages: [
      { id: 1, senderId: 3, text: "Sent an outfit suggestion.", time: "Yesterday", type: "text" },
      { id: 2, senderId: 3, image: "https://images.unsplash.com/photo-1599643478524-fb66f70d00ea?q=80&w=400", time: "Yesterday", type: "image" },
    ],
  },
  {
    id: 4,
    name: "girlesssssss",
    avatar: "https://picsum.photos/seed/group-1/100/100",
    active: false,
    isGroup: true,
    members: ["Anshita", "Arti", "aastha"],
    messages: [
      { id: 1, senderId: 1, text: "Love the new collection.", time: "Monday", type: "text" },
    ],
  },
];
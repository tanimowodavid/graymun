import type { Metadata } from "next";
import { getRoom } from "@/data/rooms";
import { RoomDetail } from "../room-detail";

const room = getRoom("essential");
export const metadata: Metadata = { title: `${room.name} room`, description: room.description };
export default function RoomPage() { return <RoomDetail room={room} />; }

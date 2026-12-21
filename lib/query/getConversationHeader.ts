
"use server";


import { auth } from "@/lib/auth";
import prisma from "../prisma";

export async function getConversationHeader(conversationId: string) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      throw new Error("Unauthorized");
    }

    if (!conversationId) {
      throw new Error("Conversation ID is required");
    }

    const conversation = await prisma.conversation.findUnique({
      where: {
        id: conversationId,
        buyerId: session.user.id,
      },
      select: {
        id: true,
        storeId: true,
        
      },
    });

    if (!conversation) {
      throw new Error("Conversation not found");
    }

    return {
      success: true,
      id: conversation.id,
      storeId: conversation.storeId,
     
    };
  } catch (error) {
    console.error("Get conversation header error:", error);

    return {
      success: false,
      message: "Failed to fetch conversation header",
    };
  }
}

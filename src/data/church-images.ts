import communityMeal from "@/assets/community-meal.webp";
import foodPantry from "@/assets/food-pantry.webp";
import missionVolunteers from "@/assets/mission-volunteers.webp";
import openChurchDoors from "@/assets/open-church-doors.webp";
import restorationConversation from "@/assets/restoration-conversation.webp";
import sanctuaryHero from "@/assets/sanctuary-hero.webp";
import worshipGathering from "@/assets/worship-gathering.webp";
import youthLearning from "@/assets/youth-learning.webp";
import type { MinistryId } from "@/data/site";

export const churchImages = {
  homeHero: sanctuaryHero,
  homeStory: communityMeal,
  aboutDoors: openChurchDoors,
  ministries: {
    worship: worshipGathering,
    charity: foodPantry,
    mission: missionVolunteers,
    restoration: restorationConversation,
    youth: youthLearning,
    general: communityMeal,
  } satisfies Record<MinistryId, string>,
};
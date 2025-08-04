import { Text, View } from "react-native";
import type { Meal } from "../contracts/meal";

interface IMealIngredientsProps {
  meal: Meal;
}

export function MealIngredients({ meal }: IMealIngredientsProps) {
  return (
    <View className="p-5 gap-6">
      <Text className="font-sans-semibold text-black-700 text-2xl">
        {meal.name}
      </Text>

      <View className="gap-2">
        <Text className="font-sans-medium text-base text-gray-700">Items</Text>

        <View>
          {meal.foods.map((food, idx) => (
            <View
              key={idx}
              className="border-b border-b-gray-400 p-[14px] flex-row items-center justify-between"
            >
              <Text className="block text-base flex-1">{food.name}</Text>
              <Text className="text-gray-700 shrink-0">{food.quantity}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

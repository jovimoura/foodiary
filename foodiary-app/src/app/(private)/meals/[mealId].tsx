import { useQuery } from "@tanstack/react-query";
import { router, useLocalSearchParams } from "expo-router";
import { ActivityIndicator, SafeAreaView, Text, View } from "react-native";
import { Button } from "../../../components/Button";
import { Logo } from "../../../components/Logo";
import { httpClient } from "../../../services/httpClient";
import { ChevronLeftIcon } from "lucide-react-native";
import { colors } from "../../../styles/colors";
import { useAuth } from "../../../hooks/useAuth";
import { useMemo } from "react";
import { StatusBar } from "expo-status-bar";
import { MealStats } from "../../../components/MealStats";
import { MealIngredients } from "../../../components/MealIngredients";

type Meal = {
  id: string;
  createdAt: string;
  icon: string;
  name: string;
  status: "uploading" | "processing" | "success" | "failed";
  foods: {
    name: string;
    quantity: string;
    calories: number;
    proteins: number;
    carbohydrates: number;
    fats: number;
  }[];
};

export default function MealDetails() {
  const { user } = useAuth();
  const { mealId } = useLocalSearchParams();

  const { data: meal, isFetching } = useQuery({
    queryKey: ["meal", mealId],
    staleTime: Infinity,
    queryFn: async () => {
      const { data } = await httpClient.get<{ meal: Meal }>(`/meals/${mealId}`);

      return data.meal;
    },
    refetchInterval: (query) => {
      if (query.state.data?.status === "success") {
        return false;
      }

      return 2_000;
    },
  });

  if (isFetching || meal?.status !== "success") {
    return (
      <View className="bg-lime-700 flex-1 items-center justify-center gap-12">
        <Logo width={187} height={60} />
        <ActivityIndicator color="#fff" />
      </View>
    );
  }

  function getTotalCalories() {
    let calories = 0;

    if (!meal) {
      return {
        calories,
      };
    }

    for (const food of meal.foods) {
      calories += food.calories;
    }

    return {
      calories,
    };
  }

  const totals = getTotalCalories();

  return (
    <View className="flex-1">
      <View className="bg-black pt-[50px]">
        <SafeAreaView className="flex-row items-center h-16 justify-between pr-4">
          <StatusBar style="light" />
          <View className="flex-row items-center justify-start">
            <Button
              className="items-center pl-2 pr-2 justify-center bg-transparent"
              onPress={router.back}
            >
              <ChevronLeftIcon color={colors.gray[100]} />
            </Button>

            <Text className="text-gray-300 text-base font-sans-medium">
              {user?.name}
            </Text>
          </View>

          <Text className="text-gray-300 font-sans-regular text-base">
            Calorias: {totals.calories}
          </Text>
        </SafeAreaView>
      </View>

      <MealStats meal={meal} />

      <MealIngredients meal={meal} />

{/* <Text>{JSON.stringify(meal, null, 2)}</Text> */}
    </View>
  );
}

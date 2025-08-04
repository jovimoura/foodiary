import { LinearGradient } from "expo-linear-gradient";
import { Text, View } from "react-native";
import type { Meal } from "../contracts/meal";

interface IMealStatsProps {
  meal: Meal;
}

export function MealStats({ meal }: IMealStatsProps) {
  const totalGrams = meal.foods.reduce((acc, currentFood) => {
    return (
      acc + currentFood.carbohydrates + currentFood.fats + currentFood.proteins
    );
  }, 0);

  const totalCarbohydrates = meal.foods.reduce(
    (acc, f) => acc + f.carbohydrates,
    0
  );
  const totalFats = meal.foods.reduce((acc, f) => acc + f.fats, 0);
  const totalProteins = meal.foods.reduce((acc, f) => acc + f.proteins, 0);

  const values = [
    { label: "carbohydrates", value: totalCarbohydrates },
    { label: "proteins", value: totalProteins },
    { label: "fats", value: totalFats }
  ];

  let raw = values.map(({ label, value }) => ({
    label,
    percentage: totalGrams > 0 ? (value / totalGrams) * 100 : 0
  }));

  // Rounded percentages
  let rounded = raw.map((p) => ({
    ...p,
    rounded: Math.round(p.percentage)
  }));

  const totalRounded = rounded.reduce((sum, p) => sum + p.rounded, 0);
  const diff = 100 - totalRounded;

  if (diff !== 0) {
    const adjustments = raw.map((p, i) => ({
      index: i,
      remainder: p.percentage - Math.floor(p.percentage)
    }));

    adjustments.sort(
      (a, b) =>
        diff > 0
          ? b.remainder - a.remainder
          : a.remainder - b.remainder
    );

    rounded[adjustments[0].index].rounded += diff;
  }

  const carbohydratesPercentage =
    rounded.find((p) => p.label === "carbohydrates")?.rounded ?? 0;
  const proteinsPercentage =
    rounded.find((p) => p.label === "proteins")?.rounded ?? 0;
  const fatsPercentage = rounded.find((p) => p.label === "fats")?.rounded ?? 0;

  // --- Prepare gradient locations ---
  const carbEnd = carbohydratesPercentage / 100;
  const proteinEnd = carbEnd + proteinsPercentage / 100;
  const fatEnd = 1;

  const gradientColors = [
    "#E8C468",
    "#E8C468",
    "#2A9D90",
    "#2A9D90",
    "#F4A462",
    "#F4A462"
  ] as const;

  const gradientLocations = [
    0,
    carbEnd,
    carbEnd,
    proteinEnd,
    proteinEnd,
    fatEnd
  ] as const;

  return (
    <View className="p-5 gap-6 border-b border-b-gray-400">
      <View className="flex-row justify-between">
        <View className="items-center gap-2">
          <Text className="font-sans-regular text-base text-gray-700">
            Carbohydrates
          </Text>
          <Text className="font-sans-medium text-base text-support-yellow">
            {totalCarbohydrates}g ({carbohydratesPercentage}%)
          </Text>
        </View>
        <View className="items-center gap-2">
          <Text className="font-sans-regular text-base text-gray-700">
            Proteins
          </Text>
          <Text className="font-sans-medium text-base text-support-teal">
            {totalProteins}g ({proteinsPercentage}%)
          </Text>
        </View>
        <View className="items-center gap-2">
          <Text className="font-sans-regular text-base text-gray-700">
            Fats
          </Text>
          <Text className="font-sans-medium text-base text-support-orange">
            {totalFats}g ({fatsPercentage}%)
          </Text>
        </View>
      </View>

      <LinearGradient
        colors={gradientColors}
        locations={gradientLocations}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={{
          width: "100%",
          height: 5,
          borderRadius: 4
        }}
      />
    </View>
  );
}

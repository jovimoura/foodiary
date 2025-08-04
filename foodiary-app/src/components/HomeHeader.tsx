import { LogOutIcon } from "lucide-react-native";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../hooks/useAuth";
import { colors } from "../styles/colors";
import { Button } from "./Button";

export function HomeHeader() {
  const { signOut, user, isSignOuting } = useAuth();

  return (
    <View className="bg-lime-400 h-[130px]">
      <SafeAreaView className="px-4 flex-row items-center justify-between">
        <View>
          <Text className="text-gray-700 text-sm font-sans-regular">
            Olá, 👋
          </Text>
          <Text className="text-black-700 text-base font-sans-semibold">
            {user?.name}
          </Text>
        </View>

        <Button
          className="size-12 items-center justify-center bg-transparent"
          onPress={signOut}
          loading={isSignOuting}
          disabled={isSignOuting}
        >
          <LogOutIcon size={20} color={colors.black[700]} />
        </Button>
      </SafeAreaView>
    </View>
  );
}

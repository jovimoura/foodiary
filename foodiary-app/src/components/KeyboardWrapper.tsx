import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { SPACINGS } from "../styles/spacings";

export function KeyboardWrapper({
  children,
  style,
  contentContainerStyle,
  ...props
}: any) {
  const safeAreaInsets = useSafeAreaInsets();
  return (
    <KeyboardAwareScrollView
      // espaço extra pra "empurrar" e fazer esse padding pra quando o teclado aparecer
      extraHeight={Platform.OS === "ios" ? 150 : 100}
      // ativa o comportamento no Android
      enableOnAndroid={true}
      // quando o teclado eh fechado, ele volta pra posicao inicial
      resetScrollToCoords={{ x: 0, y: 0 }}
      // tempo de delay pra aparecer
      keyboardOpeningTime={50}
      // aqui é os estilos do container da View
      contentContainerStyle={[
        {
          flexGrow: 1,
          padding: SPACINGS.SCREEN_PADDING,
        },
        contentContainerStyle,
      ]}
      // estilo da própria scrollview
      style={[style, { padding: 0, paddingBottom: 0 }]}
      {...props}
    >
      {children}
    </KeyboardAwareScrollView>
  );
}

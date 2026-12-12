import { Link } from "expo-router";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const colors = {
  background: "#F5F7F6",
  ink: "#04201A",
  muted: "#77827E",
  green: "#19C79A",
  line: "#E5EAE7",
  white: "#FFFFFF",
};

export default function LoginScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <View style={styles.brand}>
            <View style={styles.brandMark}>
              <Text style={styles.brandMarkText}>s</Text>
            </View>
            <Text style={styles.brandName}>Stable Way</Text>
          </View>

          <View style={styles.intro}>
            <Text style={styles.eyebrow}>SUA VIDA FINANCEIRA, MAIS LEVE</Text>
            <Text style={styles.title}>Bom ter você{"\n"}por aqui.</Text>
            <Text style={styles.subtitle}>
              Acesse sua conta e cuide do seu dinheiro do seu jeito.
            </Text>
          </View>

          <View style={styles.form}>
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>E-MAIL</Text>
              <TextInput
                accessibilityLabel="E-mail"
                autoCapitalize="none"
                autoComplete="email"
                keyboardType="email-address"
                placeholder="voce@email.com"
                placeholderTextColor="#A0AAA5"
                returnKeyType="next"
                style={styles.input}
              />
            </View>

            <View style={styles.fieldGroup}>
              <View style={styles.passwordLabelRow}>
                <Text style={styles.label}>SENHA</Text>
                <Text style={styles.forgotPassword}>Esqueceu?</Text>
              </View>
              <TextInput
                accessibilityLabel="Senha"
                autoComplete="current-password"
                placeholder="Digite sua senha"
                placeholderTextColor="#A0AAA5"
                secureTextEntry
                style={styles.input}
              />
            </View>

            <Link href="/home" asChild>
              <Pressable
                accessibilityRole="button"
                style={({ pressed }) => [
                  styles.submitButton,
                  pressed && styles.pressed,
                ]}
              >
                <Text style={styles.submitButtonText}>
                  Entrar na minha conta
                </Text>
                <Text style={styles.submitArrow}>→</Text>
              </Pressable>
            </Link>
          </View>
          <View style={styles.footer}></View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 28,
  },
  content: {
    alignSelf: "center",
    width: "100%",
    maxWidth: 420,
  },
  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 52,
  },
  brandMark: {
    width: 38,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 13,
    backgroundColor: colors.green,
  },
  brandMarkText: {
    color: colors.white,
    fontSize: 24,
    fontWeight: "700",
    lineHeight: 28,
  },
  brandName: {
    color: colors.ink,
    fontSize: 23,
    fontWeight: "700",
    letterSpacing: -0.8,
  },
  intro: {
    marginBottom: 34,
  },
  eyebrow: {
    marginBottom: 14,
    color: colors.green,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.4,
  },
  title: {
    color: colors.ink,
    fontSize: 38,
    fontWeight: "700",
    letterSpacing: -1.5,
    lineHeight: 44,
  },
  subtitle: {
    maxWidth: 330,
    marginTop: 12,
    color: colors.muted,
    fontSize: 15,
    lineHeight: 23,
  },
  form: {
    gap: 20,
  },
  fieldGroup: {
    gap: 9,
  },
  label: {
    color: colors.ink,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1,
  },
  passwordLabelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  forgotPassword: {
    color: colors.green,
    fontSize: 12,
    fontWeight: "600",
  },
  input: {
    minHeight: 54,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 14,
    backgroundColor: colors.white,
    color: colors.ink,
    fontSize: 15,
  },
  submitButton: {
    minHeight: 56,
    marginTop: 6,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: 15,
    backgroundColor: colors.green,
  },
  submitButtonText: {
    color: colors.ink,
    fontSize: 15,
    fontWeight: "700",
  },
  submitArrow: {
    color: colors.white,
    fontSize: 20,
    fontWeight: "500",
  },
  pressed: {
    opacity: 0.8,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    marginTop: 38,
  },
  securityMark: {
    width: 18,
    height: 18,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 9,
    backgroundColor: "#E1F2EA",
  },
  securityMarkText: {
    color: colors.green,
    fontSize: 11,
    fontWeight: "700",
  },
  footerText: {
    color: colors.muted,
    fontSize: 12,
  },
});

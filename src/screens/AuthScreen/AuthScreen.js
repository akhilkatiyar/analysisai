import React, {useState} from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
  Text,
  TextInput,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import {LinearGradient} from 'expo-linear-gradient';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Ionicons} from '@expo/vector-icons';
import Svg, {Path} from 'react-native-svg';

import AuthError from '../../components/AuthError';
import {loginWithEmailPassword, signupWithEmailPassword} from '../../services/api';
import styles from './AuthScreen.styles';

const PASSWORD_REQUIREMENTS = 'Use at least 6 characters.';

function GoogleIcon() {
  return (
    <Svg height="23" viewBox="0 0 24 24" width="23">
      <Path d="M21.35 12.27c0-.79-.07-1.55-.2-2.27H12v4.3h5.24a4.48 4.48 0 0 1-1.94 2.94v2.45h3.15c1.85-1.7 2.9-4.2 2.9-7.42Z" fill="#4285F4" />
      <Path d="M12 21.92c2.64 0 4.86-.87 6.48-2.33l-3.15-2.45c-.87.58-1.98.92-3.33.92-2.56 0-4.73-1.73-5.51-4.06H3.23v2.53A9.79 9.79 0 0 0 12 21.92Z" fill="#34A853" />
      <Path d="M6.49 14a5.88 5.88 0 0 1 0-3.76V7.71H3.23a9.85 9.85 0 0 0 0 8.82L6.49 14Z" fill="#FBBC05" />
      <Path d="M12 6.18c1.44 0 2.73.5 3.75 1.48l2.81-2.81C16.86 3.31 14.64 2.4 12 2.4a9.79 9.79 0 0 0-8.77 5.31L6.49 10c.78-2.33 2.95-3.82 5.51-3.82Z" fill="#EA4335" />
    </Svg>
  );
}

function mapOnboarding(userData) {
  if (!userData) return undefined;
  return {
    gender: userData.gender || null,
    age: userData.age || 28,
    skin_type: userData.skinType || 'oily',
    routine: userData.routine || 'none',
    sun_exposure: userData.sunExposure || 'less_than_30',
  };
}

function getErrorState(error, isSignUp) {
  if (error?.code === 'NETWORK_ERROR' || error?.code === 'NETWORK_TIMEOUT') {
    return {title: 'Connection unavailable', message: "We couldn't connect to the server. Please try again."};
  }
  if (error?.status === 429) {
    return {title: 'Too many attempts', message: 'Please wait a moment before trying again.'};
  }
  if (error?.status >= 500) {
    return {title: 'Something went wrong', message: "We're unable to complete your request right now. Please try again later."};
  }
  const detail = String(error?.payload?.detail || error?.message || '').toLowerCase();
  const fieldErrors = error?.payload || {};
  if (fieldErrors.email) {
    return {title: 'Invalid email address', message: String(fieldErrors.email[0] || 'Please enter a valid email address.')};
  }
  if (fieldErrors.password) {
    return {title: 'Password requirements not met', message: String(fieldErrors.password[0] || PASSWORD_REQUIREMENTS)};
  }
  if (detail.includes('already exists') || detail.includes('already registered')) {
    return {title: 'Account already exists', message: 'This email is already registered. Please log in instead.'};
  }
  if (error?.provider) {
    return {
      title: `${error.provider} sign-in unavailable`,
      message: `${error.provider} authentication is not configured yet. Use email and password instead.`,
    };
  }
  return {
    title: isSignUp ? 'Something went wrong' : 'Unable to log in',
    message: isSignUp ? "We're unable to complete your request right now. Please try again later." : 'Please check your email and password and try again.',
  };
}

export default function AuthScreen({initialMode = 'login', userData, onBack, onSwitchToSignUpFlow, onContinue}) {
  const {width} = useWindowDimensions();
  const compact = width < 380;
  const [mode, setMode] = useState(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [focusedField, setFocusedField] = useState('');

  const isSignUp = mode === 'signup';
  const clearErrors = () => {
    setError(null);
    setEmailError('');
    setPasswordError('');
  };

  const handleSocialPress = provider => {
    if (submitting) return;
    clearErrors();
    const socialError = new Error(`${provider} authentication is not configured.`);
    socialError.provider = provider === 'google' ? 'Google' : 'Apple';
    setError(getErrorState(socialError, isSignUp));
    console.warn(`[auth] ${socialError.provider} provider is not configured`);
  };

  const handlePrimaryPress = async () => {
    if (submitting) return;
    clearErrors();
    const trimmedEmail = email.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setEmailError('Enter a valid email address.');
      setError({title: 'Invalid email address', message: 'Please enter a valid email address.'});
      return;
    }
    if (!password || password.length < (isSignUp ? 6 : 1)) {
      setPasswordError(isSignUp ? PASSWORD_REQUIREMENTS : 'Enter your password.');
      setError({title: isSignUp ? 'Password requirements not met' : 'Password required', message: isSignUp ? PASSWORD_REQUIREMENTS : 'Please enter your password.'});
      return;
    }

    setSubmitting(true);
    try {
      const result = isSignUp
        ? await signupWithEmailPassword({email: trimmedEmail, password, onboarding: mapOnboarding(userData)})
        : await loginWithEmailPassword({email: trimmedEmail, password});
      onContinue?.({method: 'email', mode, email: trimmedEmail, access: result?.access, refresh: result?.refresh, user: result?.user});
    } catch (requestError) {
      console.warn('[auth] request failed', {status: requestError?.status, code: requestError?.code});
      setError(getErrorState(requestError, isSignUp));
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleMode = () => {
    clearErrors();
    if (mode === 'login' && onSwitchToSignUpFlow) {
      onSwitchToSignUpFlow();
      return;
    }
    setMode(prev => (prev === 'signup' ? 'login' : 'signup'));
  };

  return (
    <LinearGradient colors={['#EEE5FA', '#F8F5FC', '#F3EDFC']} style={styles.flex}>
      <View pointerEvents="none" style={styles.decorations}>
        <Svg height="250" width="250" style={styles.topDecoration} viewBox="0 0 250 250">
          <Path d="M0 0h236C121 13 38 89 0 229V0Z" fill="#DCC7F7" opacity="0.42" />
          <Path d="M0 0h184C94 20 29 88 0 183V0Z" fill="#E9DAFA" opacity="0.68" />
        </Svg>
        <Svg height="270" width="270" style={styles.bottomDecoration} viewBox="0 0 270 270">
          <Path d="M270 270H34c113-17 193-92 236-218v218Z" fill="#DCC7F7" opacity="0.42" />
          <Path d="M270 270H92c87-25 148-92 178-187v187Z" fill="#E9DAFA" opacity="0.68" />
        </Svg>
      </View>
      <SafeAreaView style={styles.flex}>
        <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined} keyboardVerticalOffset={Platform.OS === 'ios' ? 8 : 0}>
          <ScrollView contentContainerStyle={[styles.contentContainer, compact && styles.compactContent]} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
            <TouchableOpacity accessibilityLabel="Go back" hitSlop={12} onPress={onBack} style={styles.backButton}>
              <Ionicons name="arrow-back" size={22} color="#19162E" />
            </TouchableOpacity>
            <View style={[styles.card, compact && styles.compactCard]}>
              <View style={styles.wordmarkWrap}>
                <Text style={styles.wordmark}><Text style={styles.wordmarkPrimary}>Analysis</Text><Text style={styles.wordmarkAccent}>AI</Text></Text>
                <Svg height="25" style={styles.wordmarkDecoration} viewBox="0 0 50 25" width="50">
                  <Path d="M12 18c2-7 7-11 14-13-1 8-6 13-14 13Z" fill="#8E5AD2" />
                  <Path d="m38 3 1.3 3.7L43 8l-3.7 1.3L38 13l-1.3-3.7L33 8l3.7-1.3L38 3Z" fill="#A06ADB" />
                </Svg>
              </View>
              <View style={styles.pill}><Text style={styles.pillText}>Your Personal Care Companion</Text></View>
              <Text style={[styles.heading, compact && styles.compactHeading]}>{isSignUp ? 'Create Your Account' : 'Welcome Back'}</Text>
              <Text style={styles.subtitle}>{isSignUp ? 'Join AnalysisAI to scan, analyze, and make smarter care choices.' : 'Log in to scan products and make smarter care choices.'}</Text>

              <View style={[styles.inputShell, focusedField === 'email' && styles.inputShellFocused, emailError && styles.inputShellError]}>
                <Ionicons name="mail-outline" size={20} color="#898397" />
                <TextInput accessibilityLabel="Email address" autoCapitalize="none" autoCorrect={false} keyboardType="email-address" onBlur={() => setFocusedField('')} onChangeText={value => { setEmail(value); if (emailError) setEmailError(''); if (error?.title === 'Invalid email address') setError(null); }} onFocus={() => setFocusedField('email')} placeholder="Enter your email" placeholderTextColor="#898397" style={styles.input} value={email} />
              </View>
              {emailError ? <Text style={styles.fieldError}>{emailError}</Text> : null}
              <View style={[styles.inputShell, focusedField === 'password' && styles.inputShellFocused, passwordError && styles.inputShellError]}>
                <Ionicons name="lock-closed-outline" size={20} color="#898397" />
                <TextInput accessibilityLabel="Password" autoCapitalize="none" onBlur={() => setFocusedField('')} onChangeText={value => { setPassword(value); if (passwordError) setPasswordError(''); if (error?.title === 'Password requirements not met') setError(null); }} onFocus={() => setFocusedField('password')} placeholder={isSignUp ? 'Create a password' : 'Enter your password'} placeholderTextColor="#898397" secureTextEntry={!showPassword} style={styles.input} value={password} />
                <TouchableOpacity accessibilityLabel={showPassword ? 'Hide password' : 'Show password'} hitSlop={10} onPress={() => setShowPassword(prev => !prev)}><Ionicons name={showPassword ? 'eye-off-outline' : 'eye-outline'} size={20} color="#898397" /></TouchableOpacity>
              </View>
              {passwordError ? <Text style={styles.fieldError}>{passwordError}</Text> : null}
              <AuthError error={error} onDismiss={() => setError(null)} />

              <TouchableOpacity activeOpacity={0.88} disabled={submitting} onPress={handlePrimaryPress} style={[styles.submitButton, submitting && styles.submitButtonDisabled]}>
                <LinearGradient colors={['#A06ADB', '#8146C6', '#5C2CA5']} end={{x: 1, y: 0}} start={{x: 0, y: 0}} style={styles.submitGradient}>
                  {submitting ? <View style={styles.loadingRow}><ActivityIndicator color="#FFFFFF" size="small" /><Text style={styles.submitText}>{isSignUp ? 'Creating account...' : 'Signing in...'}</Text></View> : <Text style={styles.submitText}>{isSignUp ? 'Sign Up' : 'Log In'}</Text>}
                </LinearGradient>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleToggleMode} style={styles.switchWrap}><Text style={styles.switchText}>{isSignUp ? 'Already have an account? ' : "Don't have an account? "}<Text style={styles.switchLink}>{isSignUp ? 'Log In' : 'Sign Up'}</Text></Text></TouchableOpacity>

              <View style={styles.orRow}><View style={styles.orLine} /><Text style={styles.orText}>OR</Text><View style={styles.orLine} /></View>
              <View style={styles.socialButtonsWrap}>
                <TouchableOpacity activeOpacity={0.85} onPress={() => handleSocialPress('google')} style={styles.socialButton}>
                  <View style={styles.socialGroup}><GoogleIcon /><Text style={styles.socialButtonText}>Continue with Google</Text></View>
                </TouchableOpacity>
                <TouchableOpacity activeOpacity={0.85} onPress={() => handleSocialPress('apple')} style={styles.socialButton}>
                  <View style={styles.socialGroup}><Ionicons name="logo-apple" size={23} color="#19162E" /><Text style={styles.socialButtonText}>Continue with Apple</Text></View>
                </TouchableOpacity>
              </View>
              <Text style={styles.termsText}>By signing up, you agree to our{`\n`}<Text style={styles.termsLink}>Terms of Service & Privacy Policy</Text></Text>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

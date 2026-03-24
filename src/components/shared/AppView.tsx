import { View, ViewProps } from "react-native";
import { Styles } from "../../styles/global-styles";

interface AppViewProps extends ViewProps {
  children?: React.ReactNode; //Most general definition of a node at the Virtual-DOM's tree
}

export const AppView = ({ children, style, ...props } : AppViewProps) => {
  return ( <View style={[Styles.View, style]} {...props} > {children} </View> );
};
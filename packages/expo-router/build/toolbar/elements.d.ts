import { type ColorValue, type StyleProp, type ViewStyle } from 'react-native';
import type { SFSymbol } from 'sf-symbols-typescript';
import { LinkMenuAction, type LinkMenuActionProps, type LinkMenuProps } from '../link/elements';
/**
 * For available props, see [LinkMenuProps](./router/#linkmenuprops).
 *
 * @platform ios
 */
export interface ToolbarMenuProps extends LinkMenuProps {
    /**
     * Whether the button shares the background with adjacent toolbar items.
     *
     * **important**: Text buttons cannot share the background.
     *
     * Only available for root level menus.
     *
     * @see https://developer.apple.com/documentation/uikit/uibarbuttonitem/sharesbackground
     *
     * @default true
     *
     * @platform iOS 26+
     */
    sharesBackground?: boolean;
    /**
     * Whether to hide the shared background when `sharesBackground` is enabled.
     *
     * Only available for root level menus.
     *
     * @see https://developer.apple.com/documentation/uikit/uibarbuttonitem/hidessharedbackground
     *
     * @platform iOS 26+
     */
    hidesSharedBackground?: boolean;
}
/**
 * Adds a context menu for to a toolbar.
 *
 * @example
 * ```tsx
 * <Toolbar>
 *   <Toolbar.Menu title="Options">
 *     <Toolbar.MenuAction title="Action 1" onPress={() => {}} />
 *     <Toolbar.MenuAction title="Action 2" onPress={() => {}} />
 *   </Toolbar.Menu>
 * </Toolbar>
 * ```
 *
 * For available props, see [LinkMenuProps](./router/#linkmenuprops).
 *
 * @platform ios
 */
export declare const ToolbarMenu: import("react").FC<LinkMenuProps>;
/**
 * For available props, see [LinkMenuActionProps](./router/#linkmenuactionprops).
 *
 * @platform ios
 */
export type ToolbarMenuActionProps = LinkMenuActionProps;
/**
 * A single action item within a toolbar menu.
 *
 * @example
 * ```tsx
 * <Toolbar>
 *   <Toolbar.Menu title="Options">
 *     <Toolbar.MenuAction title="Action 1" onPress={() => {}} />
 *     <Toolbar.MenuAction title="Action 2" onPress={() => {}} />
 *   </Toolbar.Menu>
 * </Toolbar>
 * ```
 *
 * For available props, see [LinkMenuActionProps](./router/#linkmenuactionprops).
 *
 * @platform ios
 */
export declare const ToolbarMenuAction: typeof LinkMenuAction;
export interface ToolbarButtonProps {
    /**
     * String content to display inside the button.
     * If `sf` is provided, this will be used as the accessibility label.
     */
    children?: React.ReactNode;
    /**
     * The name of the SF Symbol to display as the button icon.
     * For a list of available symbols, see [SF Symbols](https://developer.apple.com/sf-symbols/).
     */
    sf?: SFSymbol;
    /**
     * Callback function when the button is pressed.
     */
    onPress?: () => void;
    /**
     * Color to apply to the button icon.
     */
    tintColor?: ColorValue;
    /**
     * Whether the button should be hidden
     *
     * @default false
     */
    hidden?: boolean;
    /**
     * Whether to separate the background of this item from other header items.
     *
     * **important**: Text buttons cannot share the background.
     *
     * This prop reverses the native behavior of `sharesBackground`.
     *
     * @see https://developer.apple.com/documentation/uikit/uibarbuttonitem/sharesbackground
     *
     * @default false
     *
     * @platform iOS 26+
     */
    separateBackground?: boolean;
    /**
     * Whether to hide the shared background.
     *
     * @see https://developer.apple.com/documentation/uikit/uibarbuttonitem/hidessharedbackground
     *
     * @platform iOS 26+
     */
    hidesSharedBackground?: boolean;
}
/**
 * A button component for use in the toolbar.
 * It should only be used as a child of `Toolbar`.
 *
 * @example
 * ```tsx
 * <Toolbar>
 *   <Toolbar.Button sf="magnifyingglass" tintColor={Color.ios.placeholderText} />
 *   <Toolbar.Button>Text Button</Toolbar.Button>
 *   <Toolbar.Button hidden={!isSearchFocused} sf="xmark" onPress={handleClear} />
 * </Toolbar>
 * ```
 *
 * @platform ios
 */
export declare const ToolbarButton: ({ children, sf, onPress, separateBackground, ...rest }: ToolbarButtonProps) => import("react").JSX.Element;
export type ToolbarSpacerProps = {
    /**
     * By default, the spacer is flexible and expands to fill available space.
     * If a width is provided, it creates a [fixed-width spacer](https://developer.apple.com/documentation/uikit/uibarbuttonitem/fixedspace(_:)).
     */
    width?: number;
    /**
     * Whether the spacer should be hidden.
     *
     * @default false
     */
    hidden?: boolean;
    /**
     * Whether the spacer shares the background with adjacent toolbar items.
     *
     * @see https://developer.apple.com/documentation/uikit/uibarbuttonitem/sharesbackground
     *
     * @platform iOS 26+
     * @default false
     */
    sharesBackground?: boolean;
    /**
     * Whether to hide the shared background when `sharesBackground` is enabled.
     *
     * @see https://developer.apple.com/documentation/uikit/uibarbuttonitem/hidessharedbackground
     *
     * @platform iOS 26+
     */
    hidesSharedBackground?: boolean;
};
/**
 * A spacer component for the toolbar.
 * Without a width, it creates a flexible spacer that expands to fill available space.
 * With a width, it creates a fixed-width spacer.
 * It should only be used as a child of `Toolbar`.
 *
 * @example
 * ```tsx
 * <Toolbar>
 *   <Toolbar.Spacer />
 *   <Toolbar.Button sf="magnifyingglass" />
 *   <Toolbar.Spacer width={20} />
 *   <Toolbar.Button sf="mic" />
 *   <Toolbar.Spacer />
 * </Toolbar>
 * ```
 *
 * @platform ios
 */
export declare const ToolbarSpacer: ({ width, ...rest }: ToolbarSpacerProps) => import("react").JSX.Element;
/**
 * Props for the ToolbarView component.
 *
 * @platform ios
 */
export interface ToolbarViewProps {
    /**
     * Whether to hide the shared background when `sharesBackground` is enabled.
     *
     * @see https://developer.apple.com/documentation/uikit/uibarbuttonitem/hidessharedbackground
     *
     * @platform iOS 18+
     */
    hidesSharedBackground?: boolean;
    /**
     * Whether to separate the background of this item from other header items.
     *
     * **important**: Text buttons cannot share the background.
     *
     * This prop reverses the native behavior of `sharesBackground`.
     *
     * @see https://developer.apple.com/documentation/uikit/uibarbuttonitem/sharesbackground
     *
     * @default false
     *
     * @platform iOS 26+
     */
    separateBackground?: boolean;
    /**
     * React elements to render inside the toolbar view.
     */
    children: React.ReactNode;
    /**
     * Whether the view should be hidden.
     *
     * @default false
     */
    hidden?: boolean;
    /**
     * Style properties for the view.
     * Note: Position-related styles (position, inset, top, left, right, bottom, flex) are not allowed.
     */
    style?: StyleProp<Omit<ViewStyle, 'position' | 'inset' | 'top' | 'left' | 'right' | 'bottom' | 'flex'>>;
}
/**
 * A custom view component for the toolbar that can contain any React elements.
 * Useful for embedding custom components.
 * It should only be used as a child of `Toolbar`.
 *
 * The items within the view will be absolutely positioned, so flexbox styles will not work as expected.
 *
 * @example
 * ```tsx
 * <Toolbar>
 *   <Toolbar.Spacer />
 *   <Toolbar.View style={{ width: 200 }}>
 *     <TextInput
 *       placeholder="Search"
 *       placeholderTextColor={Color.ios.placeholderText}
 *     />
 *   </Toolbar.View>
 *   <Toolbar.View separateBackground style={{ width: 32, height: 32 }}>
 *     <Pressable onPress={handlePress}>
 *       <SymbolView name="plus" size={22} />
 *     </Pressable>
 *   </Toolbar.View>
 * </Toolbar>
 * ```
 *
 * @platform ios
 */
export declare const ToolbarView: ({ children, style, separateBackground, ...rest }: ToolbarViewProps) => import("react").JSX.Element;
export interface ToolbarProps {
    children?: React.ReactNode;
}
/**
 * The main Toolbar component that provides a customizable toolbar at the bottom of the screen.
 *
 * @example
 * ```tsx
 * <Toolbar>
 *   <Toolbar.Spacer />
 *   <Toolbar.Button sf="magnifyingglass" tintColor={Color.ios.placeholderText} />
 *   <Toolbar.View style={{ width: 200 }}>
 *     <TextInput placeholder="Search" />
 *   </Toolbar.View>
 *   <Toolbar.Menu icon="ellipsis">
 *     <Toolbar.MenuAction icon="mail" title="Send email" onPress={() => {}} />
 *     <Toolbar.MenuAction icon="trash" title="Delete" destructive onPress={() => {}} />
 *   </Toolbar.Menu>
 *   <Toolbar.Spacer />
 * </Toolbar>
 * ```
 *
 * @platform ios
 */
export declare const ToolbarHost: (props: ToolbarProps) => import("react").JSX.Element;
//# sourceMappingURL=elements.d.ts.map
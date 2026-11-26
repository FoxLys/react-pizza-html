/// <reference types="react-scripts" />
declare module '*.scss';

declare module '*.svg' {
	const content: React.FunctionComponent<React.SVGAttributes<SVGElement>>;
	export default content;
}
declare module '*.png' {
	const content: any;
	export default content;
}

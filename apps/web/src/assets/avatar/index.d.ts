declare module '*.png' {
  const content: string | { src: string; height: number; width: number };
  export default content;
}

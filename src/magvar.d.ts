declare module "magvar" {
  export function magvar(
    latitude: number,
    longitude: number,
    altitude?: number,
    when?: Date | number,
  ): number;
  export function magneticField(
    latitude: number,
    longitude: number,
    altitude?: number,
    when?: Date | number,
  ): { h: number; decl: number; [key: string]: number };
}

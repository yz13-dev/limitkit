import z from "zod";

const limitKitPlanSymbol = Symbol.for("limitkit.plan");
const limitKitFeatureIncludeSymbol = Symbol.for("limitkit.feature_include");

const entityIdSchema = z
  .string()
  .min(1, "Id must not be empty")
  .max(64, "Id must be 64 characters or fewer")
  .regex(/^[a-z0-9_-]+$/, "Id must be lowercase alphanumeric with dashes or underscores");

const planNameSchema = z.string().min(1, "Plan name must not be empty");
const planGroupSchema = z.string().min(1, "Plan group must not be empty").max(64);
const priceSchema = z.object({
  amount: z
    .number()
    .positive("Price amount must be positive")
    .max(999_999.99, "Price amount must not exceed $999,999.99"),
  interval: z.enum(["month", "year"]),
});
const limitSchema = z.number().int().positive("Limit must be a positive integer");

const meteredFeatureConfigSchema = z.object({
  limit: z.number().int().positive("Feature limit must be a positive integer"),
  reset: z.enum(["day", "week", "month", "year"]),
});

function formatValidationError(
  entityType: "feature" | "feature include" | "plan",
  id: string,
  messages: string[],
): Error {
  return new Error(
    `Invalid ${entityType} "${id}":\n${messages.map((message) => `  - ${message}`).join("\n")}`,
  );
}

export type FeatureType = "boolean" | "metered";
export type PriceInterval = z.infer<typeof priceSchema>["interval"];
export type MeteredResetInterval = z.infer<typeof meteredFeatureConfigSchema>["reset"];
export type PlanPrice = z.infer<typeof priceSchema>;
export type PlanLimit = z.infer<typeof limitSchema>;
export type MeteredFeatureConfig = z.infer<typeof meteredFeatureConfigSchema>;

export interface LimitKitFeatureDefinition<
  TId extends string = string,
  TType extends FeatureType = FeatureType,
> {
  id: TId;
  type: TType;
}

type BooleanFeatureDefinition<TId extends string = string> = LimitKitFeatureDefinition<
  TId,
  "boolean"
>;
type MeteredFeatureDefinition<TId extends string = string> = LimitKitFeatureDefinition<
  TId,
  "metered"
>;

type BooleanFeatureInclude<TFeature extends BooleanFeatureDefinition = BooleanFeatureDefinition> =
  Readonly<{
    config: undefined;
    feature: TFeature;
  }>;

type MeteredFeatureInclude<TFeature extends MeteredFeatureDefinition = MeteredFeatureDefinition> =
  Readonly<{
    config: MeteredFeatureConfig;
    feature: TFeature;
  }>;

export type LimitKitFeatureInclude =
  | BooleanFeatureInclude<BooleanFeatureDefinition>
  | MeteredFeatureInclude<MeteredFeatureDefinition>;

type BooleanFeatureCallable<TFeature extends BooleanFeatureDefinition> =
  (() => BooleanFeatureInclude<TFeature>) & Readonly<TFeature>;

type MeteredFeatureCallable<TFeature extends MeteredFeatureDefinition> = ((
  config: MeteredFeatureConfig,
) => MeteredFeatureInclude<TFeature>) &
  Readonly<TFeature>;

export type LimitKitFeature<TFeature extends LimitKitFeatureDefinition = LimitKitFeatureDefinition> =
  TFeature extends BooleanFeatureDefinition
  ? BooleanFeatureCallable<TFeature>
  : TFeature extends MeteredFeatureDefinition
  ? MeteredFeatureCallable<TFeature>
  : never;

export interface LimitKitPlanConfig<TId extends string = string> {
  default?: boolean;
  group?: string;
  id: TId;
  includes?: readonly LimitKitFeatureInclude[];
  name?: string;
  price?: PlanPrice;
  limit?: PlanLimit;
}

export type LimitKitPlan<TConfig extends LimitKitPlanConfig = LimitKitPlanConfig> = Readonly<
  Omit<TConfig, "includes"> & {
    includes: TConfig["includes"] extends readonly LimitKitFeatureInclude[]
    ? TConfig["includes"]
    : readonly LimitKitFeatureInclude[];
  }
>;

export type LimitkitPlansModule = readonly LimitKitPlan[];

function defineHiddenBrand(target: object, symbol: symbol): void {
  Object.defineProperty(target, symbol, {
    configurable: false,
    enumerable: false,
    value: true,
    writable: false,
  });
}

export function isLimikitFeatureInclude(value: unknown): value is LimitKitFeatureInclude {
  return (
    value !== null &&
    typeof value === "object" &&
    (value as Record<PropertyKey, unknown>)[limitKitFeatureIncludeSymbol] === true
  );
}

export function plan<const TConfig extends LimitKitPlanConfig>(config: TConfig): LimitKitPlan<TConfig> {
  const result = z
    .object({
      default: z.boolean().optional(),
      group: planGroupSchema.optional(),
      id: entityIdSchema,
      includes: z.array(z.unknown()).optional(),
      name: planNameSchema.optional(),
      price: priceSchema.optional(),
      limit: limitSchema.optional(),
    })
    .safeParse(config);

  if (!result.success) {
    const id = typeof config?.id === "string" ? config.id : "<unknown>";
    throw formatValidationError(
      "plan",
      id,
      result.error.issues.map((issue) => issue.message),
    );
  }

  const parsed = result.data;
  const includes = parsed.includes ?? [];
  const invalidInclude = includes.find((include) => !isLimikitFeatureInclude(include));
  if (invalidInclude) {
    throw formatValidationError("plan", parsed.id, [
      "Includes must contain values returned by feature(...)",
    ]);
  }

  if (parsed.default && !parsed.group) {
    throw formatValidationError("plan", parsed.id, ['Default plans must define a "group"']);
  }

  const builtPlan = {
    ...parsed,
    includes: includes as readonly LimitKitFeatureInclude[],
  } as LimitKitPlan<TConfig>;
  defineHiddenBrand(builtPlan, limitKitPlanSymbol);

  return Object.freeze(builtPlan);
}

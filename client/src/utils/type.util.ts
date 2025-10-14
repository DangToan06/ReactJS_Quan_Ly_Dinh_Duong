export interface AccountI {
  id: number;
  email: string;
  username: string;
  password: string;
  favorites: number[];
}

export interface CategoryI {
  id: number;
  name: string;
  description: string;
}

export interface FoodI {
  id: number;
  name: string;
  source: string;
  category: string;
  quantity: string;
  macronutrients: {
    energy: number;
    carbohydrate: number;
    fat: number;
    protein: number;
  };
  micronutrients: {
    cholesterol: number | null;
    fiber: number | null;
    sodium: number | null;
    water: number | null;
    vitaminA: number | null;
    vitaminB6: number | null;
    vitaminB12: number | null;
    vitaminC: number | null;
    vitaminD: number | null;
    vitaminE: number | null;
    vitaminK: number | null;
    starch: number | null;
    lactose: number | null;
    alcohol: number | null;
    caffeine: number | null;
    sugars: number | null;
    calcium: number | null;
    iron: number | null;
    magnesium: number | null;
    phosphorus: number | null;
    potassium: number | null;
    zinc: number | null;
    copper: number | null;
    fluoride: number | null;
    manganese: number | null;
    selenium: number | null;
    thiamin: number | null;
    riboflavin: number | null;
    niacin: number | null;
    pantothenicAcid: number | null;
    folateTotal: number | null;
    folicAcid: number | null;
    fattyAcidsTrans: number | null;
    fattyAcidsSaturated: number | null;
    fattyAcidsMonounsaturated: number | null;
    fattyAcidsPolyunsaturated: number | null;
    chloride: number | null;
  };
}

export interface RecipeI {
  id: number;
  coverSrc: string;
  name: string;
  description: string;
  author: string;
  totalTime: string;
  preparationTime: string;
  finalWeight: number;
  portions: number;
  ingredients: FoodI[];
  cookingMethods: CookingMethodsI[];
  category: number[];
  likes: number;
  totalEnergy: number;
  totalFat: number;
  totalCarbohydrate: number;
  totalProtein: number;
}

export interface CookingMethodsI {
  id: number;
  contents: string;
}

export interface InitialStateType<T> {
  status: "idle" | "pending" | "success" | "failed";
  data: T[];
  allData?: RecipeI[];
  error: null | undefined | string;
  recipe?: RecipeI | null;
  isAdd?: boolean;
  newRecipes?: RecipeI;
}

type NutrientKey = keyof FoodI["micronutrients"];

export interface Nutrient {
  name: NutrientKey;
  unit: string;
}

type MacronutrientKey = "energy" | "carbohydrate" | "fat" | "protein";

export interface Macronutrient {
  name: MacronutrientKey;
  unit: string;
}

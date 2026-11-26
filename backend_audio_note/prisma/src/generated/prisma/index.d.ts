
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Usuario
 * 
 */
export type Usuario = $Result.DefaultSelection<Prisma.$UsuarioPayload>
/**
 * Model Audio
 * 
 */
export type Audio = $Result.DefaultSelection<Prisma.$AudioPayload>
/**
 * Model Apunte
 * 
 */
export type Apunte = $Result.DefaultSelection<Prisma.$ApuntePayload>
/**
 * Model Canvas
 * 
 */
export type Canvas = $Result.DefaultSelection<Prisma.$CanvasPayload>
/**
 * Model CanvasImg
 * 
 */
export type CanvasImg = $Result.DefaultSelection<Prisma.$CanvasImgPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Usuarios
 * const usuarios = await prisma.usuario.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Usuarios
   * const usuarios = await prisma.usuario.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.usuario`: Exposes CRUD operations for the **Usuario** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Usuarios
    * const usuarios = await prisma.usuario.findMany()
    * ```
    */
  get usuario(): Prisma.UsuarioDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.audio`: Exposes CRUD operations for the **Audio** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Audio
    * const audio = await prisma.audio.findMany()
    * ```
    */
  get audio(): Prisma.AudioDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.apunte`: Exposes CRUD operations for the **Apunte** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Apuntes
    * const apuntes = await prisma.apunte.findMany()
    * ```
    */
  get apunte(): Prisma.ApunteDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.canvas`: Exposes CRUD operations for the **Canvas** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Canvas
    * const canvas = await prisma.canvas.findMany()
    * ```
    */
  get canvas(): Prisma.CanvasDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.canvasImg`: Exposes CRUD operations for the **CanvasImg** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CanvasImgs
    * const canvasImgs = await prisma.canvasImg.findMany()
    * ```
    */
  get canvasImg(): Prisma.CanvasImgDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.19.2
   * Query Engine version: c2990dca591cba766e3b7ef5d9e8a84796e47ab7
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Usuario: 'Usuario',
    Audio: 'Audio',
    Apunte: 'Apunte',
    Canvas: 'Canvas',
    CanvasImg: 'CanvasImg'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "usuario" | "audio" | "apunte" | "canvas" | "canvasImg"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Usuario: {
        payload: Prisma.$UsuarioPayload<ExtArgs>
        fields: Prisma.UsuarioFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UsuarioFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UsuarioFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          findFirst: {
            args: Prisma.UsuarioFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UsuarioFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          findMany: {
            args: Prisma.UsuarioFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>[]
          }
          create: {
            args: Prisma.UsuarioCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          createMany: {
            args: Prisma.UsuarioCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UsuarioCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>[]
          }
          delete: {
            args: Prisma.UsuarioDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          update: {
            args: Prisma.UsuarioUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          deleteMany: {
            args: Prisma.UsuarioDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UsuarioUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UsuarioUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>[]
          }
          upsert: {
            args: Prisma.UsuarioUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          aggregate: {
            args: Prisma.UsuarioAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUsuario>
          }
          groupBy: {
            args: Prisma.UsuarioGroupByArgs<ExtArgs>
            result: $Utils.Optional<UsuarioGroupByOutputType>[]
          }
          count: {
            args: Prisma.UsuarioCountArgs<ExtArgs>
            result: $Utils.Optional<UsuarioCountAggregateOutputType> | number
          }
        }
      }
      Audio: {
        payload: Prisma.$AudioPayload<ExtArgs>
        fields: Prisma.AudioFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AudioFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AudioPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AudioFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AudioPayload>
          }
          findFirst: {
            args: Prisma.AudioFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AudioPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AudioFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AudioPayload>
          }
          findMany: {
            args: Prisma.AudioFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AudioPayload>[]
          }
          create: {
            args: Prisma.AudioCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AudioPayload>
          }
          createMany: {
            args: Prisma.AudioCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AudioCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AudioPayload>[]
          }
          delete: {
            args: Prisma.AudioDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AudioPayload>
          }
          update: {
            args: Prisma.AudioUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AudioPayload>
          }
          deleteMany: {
            args: Prisma.AudioDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AudioUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AudioUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AudioPayload>[]
          }
          upsert: {
            args: Prisma.AudioUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AudioPayload>
          }
          aggregate: {
            args: Prisma.AudioAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAudio>
          }
          groupBy: {
            args: Prisma.AudioGroupByArgs<ExtArgs>
            result: $Utils.Optional<AudioGroupByOutputType>[]
          }
          count: {
            args: Prisma.AudioCountArgs<ExtArgs>
            result: $Utils.Optional<AudioCountAggregateOutputType> | number
          }
        }
      }
      Apunte: {
        payload: Prisma.$ApuntePayload<ExtArgs>
        fields: Prisma.ApunteFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ApunteFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApuntePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ApunteFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApuntePayload>
          }
          findFirst: {
            args: Prisma.ApunteFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApuntePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ApunteFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApuntePayload>
          }
          findMany: {
            args: Prisma.ApunteFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApuntePayload>[]
          }
          create: {
            args: Prisma.ApunteCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApuntePayload>
          }
          createMany: {
            args: Prisma.ApunteCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ApunteCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApuntePayload>[]
          }
          delete: {
            args: Prisma.ApunteDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApuntePayload>
          }
          update: {
            args: Prisma.ApunteUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApuntePayload>
          }
          deleteMany: {
            args: Prisma.ApunteDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ApunteUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ApunteUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApuntePayload>[]
          }
          upsert: {
            args: Prisma.ApunteUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApuntePayload>
          }
          aggregate: {
            args: Prisma.ApunteAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateApunte>
          }
          groupBy: {
            args: Prisma.ApunteGroupByArgs<ExtArgs>
            result: $Utils.Optional<ApunteGroupByOutputType>[]
          }
          count: {
            args: Prisma.ApunteCountArgs<ExtArgs>
            result: $Utils.Optional<ApunteCountAggregateOutputType> | number
          }
        }
      }
      Canvas: {
        payload: Prisma.$CanvasPayload<ExtArgs>
        fields: Prisma.CanvasFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CanvasFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CanvasPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CanvasFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CanvasPayload>
          }
          findFirst: {
            args: Prisma.CanvasFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CanvasPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CanvasFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CanvasPayload>
          }
          findMany: {
            args: Prisma.CanvasFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CanvasPayload>[]
          }
          create: {
            args: Prisma.CanvasCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CanvasPayload>
          }
          createMany: {
            args: Prisma.CanvasCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CanvasCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CanvasPayload>[]
          }
          delete: {
            args: Prisma.CanvasDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CanvasPayload>
          }
          update: {
            args: Prisma.CanvasUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CanvasPayload>
          }
          deleteMany: {
            args: Prisma.CanvasDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CanvasUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CanvasUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CanvasPayload>[]
          }
          upsert: {
            args: Prisma.CanvasUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CanvasPayload>
          }
          aggregate: {
            args: Prisma.CanvasAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCanvas>
          }
          groupBy: {
            args: Prisma.CanvasGroupByArgs<ExtArgs>
            result: $Utils.Optional<CanvasGroupByOutputType>[]
          }
          count: {
            args: Prisma.CanvasCountArgs<ExtArgs>
            result: $Utils.Optional<CanvasCountAggregateOutputType> | number
          }
        }
      }
      CanvasImg: {
        payload: Prisma.$CanvasImgPayload<ExtArgs>
        fields: Prisma.CanvasImgFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CanvasImgFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CanvasImgPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CanvasImgFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CanvasImgPayload>
          }
          findFirst: {
            args: Prisma.CanvasImgFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CanvasImgPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CanvasImgFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CanvasImgPayload>
          }
          findMany: {
            args: Prisma.CanvasImgFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CanvasImgPayload>[]
          }
          create: {
            args: Prisma.CanvasImgCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CanvasImgPayload>
          }
          createMany: {
            args: Prisma.CanvasImgCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CanvasImgCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CanvasImgPayload>[]
          }
          delete: {
            args: Prisma.CanvasImgDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CanvasImgPayload>
          }
          update: {
            args: Prisma.CanvasImgUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CanvasImgPayload>
          }
          deleteMany: {
            args: Prisma.CanvasImgDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CanvasImgUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CanvasImgUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CanvasImgPayload>[]
          }
          upsert: {
            args: Prisma.CanvasImgUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CanvasImgPayload>
          }
          aggregate: {
            args: Prisma.CanvasImgAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCanvasImg>
          }
          groupBy: {
            args: Prisma.CanvasImgGroupByArgs<ExtArgs>
            result: $Utils.Optional<CanvasImgGroupByOutputType>[]
          }
          count: {
            args: Prisma.CanvasImgCountArgs<ExtArgs>
            result: $Utils.Optional<CanvasImgCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    usuario?: UsuarioOmit
    audio?: AudioOmit
    apunte?: ApunteOmit
    canvas?: CanvasOmit
    canvasImg?: CanvasImgOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type UsuarioCountOutputType
   */

  export type UsuarioCountOutputType = {
    audios: number
  }

  export type UsuarioCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    audios?: boolean | UsuarioCountOutputTypeCountAudiosArgs
  }

  // Custom InputTypes
  /**
   * UsuarioCountOutputType without action
   */
  export type UsuarioCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsuarioCountOutputType
     */
    select?: UsuarioCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UsuarioCountOutputType without action
   */
  export type UsuarioCountOutputTypeCountAudiosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AudioWhereInput
  }


  /**
   * Count Type AudioCountOutputType
   */

  export type AudioCountOutputType = {
    apuntes: number
  }

  export type AudioCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    apuntes?: boolean | AudioCountOutputTypeCountApuntesArgs
  }

  // Custom InputTypes
  /**
   * AudioCountOutputType without action
   */
  export type AudioCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AudioCountOutputType
     */
    select?: AudioCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * AudioCountOutputType without action
   */
  export type AudioCountOutputTypeCountApuntesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ApunteWhereInput
  }


  /**
   * Count Type ApunteCountOutputType
   */

  export type ApunteCountOutputType = {
    canvas: number
  }

  export type ApunteCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    canvas?: boolean | ApunteCountOutputTypeCountCanvasArgs
  }

  // Custom InputTypes
  /**
   * ApunteCountOutputType without action
   */
  export type ApunteCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApunteCountOutputType
     */
    select?: ApunteCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ApunteCountOutputType without action
   */
  export type ApunteCountOutputTypeCountCanvasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CanvasWhereInput
  }


  /**
   * Count Type CanvasCountOutputType
   */

  export type CanvasCountOutputType = {
    imagenes: number
  }

  export type CanvasCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    imagenes?: boolean | CanvasCountOutputTypeCountImagenesArgs
  }

  // Custom InputTypes
  /**
   * CanvasCountOutputType without action
   */
  export type CanvasCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CanvasCountOutputType
     */
    select?: CanvasCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CanvasCountOutputType without action
   */
  export type CanvasCountOutputTypeCountImagenesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CanvasImgWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Usuario
   */

  export type AggregateUsuario = {
    _count: UsuarioCountAggregateOutputType | null
    _avg: UsuarioAvgAggregateOutputType | null
    _sum: UsuarioSumAggregateOutputType | null
    _min: UsuarioMinAggregateOutputType | null
    _max: UsuarioMaxAggregateOutputType | null
  }

  export type UsuarioAvgAggregateOutputType = {
    id: number | null
  }

  export type UsuarioSumAggregateOutputType = {
    id: number | null
  }

  export type UsuarioMinAggregateOutputType = {
    id: number | null
    email: string | null
    created_at: Date | null
  }

  export type UsuarioMaxAggregateOutputType = {
    id: number | null
    email: string | null
    created_at: Date | null
  }

  export type UsuarioCountAggregateOutputType = {
    id: number
    email: number
    created_at: number
    _all: number
  }


  export type UsuarioAvgAggregateInputType = {
    id?: true
  }

  export type UsuarioSumAggregateInputType = {
    id?: true
  }

  export type UsuarioMinAggregateInputType = {
    id?: true
    email?: true
    created_at?: true
  }

  export type UsuarioMaxAggregateInputType = {
    id?: true
    email?: true
    created_at?: true
  }

  export type UsuarioCountAggregateInputType = {
    id?: true
    email?: true
    created_at?: true
    _all?: true
  }

  export type UsuarioAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Usuario to aggregate.
     */
    where?: UsuarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Usuarios to fetch.
     */
    orderBy?: UsuarioOrderByWithRelationInput | UsuarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UsuarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Usuarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Usuarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Usuarios
    **/
    _count?: true | UsuarioCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UsuarioAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UsuarioSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UsuarioMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UsuarioMaxAggregateInputType
  }

  export type GetUsuarioAggregateType<T extends UsuarioAggregateArgs> = {
        [P in keyof T & keyof AggregateUsuario]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUsuario[P]>
      : GetScalarType<T[P], AggregateUsuario[P]>
  }




  export type UsuarioGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UsuarioWhereInput
    orderBy?: UsuarioOrderByWithAggregationInput | UsuarioOrderByWithAggregationInput[]
    by: UsuarioScalarFieldEnum[] | UsuarioScalarFieldEnum
    having?: UsuarioScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UsuarioCountAggregateInputType | true
    _avg?: UsuarioAvgAggregateInputType
    _sum?: UsuarioSumAggregateInputType
    _min?: UsuarioMinAggregateInputType
    _max?: UsuarioMaxAggregateInputType
  }

  export type UsuarioGroupByOutputType = {
    id: number
    email: string
    created_at: Date
    _count: UsuarioCountAggregateOutputType | null
    _avg: UsuarioAvgAggregateOutputType | null
    _sum: UsuarioSumAggregateOutputType | null
    _min: UsuarioMinAggregateOutputType | null
    _max: UsuarioMaxAggregateOutputType | null
  }

  type GetUsuarioGroupByPayload<T extends UsuarioGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UsuarioGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UsuarioGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UsuarioGroupByOutputType[P]>
            : GetScalarType<T[P], UsuarioGroupByOutputType[P]>
        }
      >
    >


  export type UsuarioSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    created_at?: boolean
    audios?: boolean | Usuario$audiosArgs<ExtArgs>
    _count?: boolean | UsuarioCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["usuario"]>

  export type UsuarioSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    created_at?: boolean
  }, ExtArgs["result"]["usuario"]>

  export type UsuarioSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    created_at?: boolean
  }, ExtArgs["result"]["usuario"]>

  export type UsuarioSelectScalar = {
    id?: boolean
    email?: boolean
    created_at?: boolean
  }

  export type UsuarioOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "email" | "created_at", ExtArgs["result"]["usuario"]>
  export type UsuarioInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    audios?: boolean | Usuario$audiosArgs<ExtArgs>
    _count?: boolean | UsuarioCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UsuarioIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UsuarioIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UsuarioPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Usuario"
    objects: {
      audios: Prisma.$AudioPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      email: string
      created_at: Date
    }, ExtArgs["result"]["usuario"]>
    composites: {}
  }

  type UsuarioGetPayload<S extends boolean | null | undefined | UsuarioDefaultArgs> = $Result.GetResult<Prisma.$UsuarioPayload, S>

  type UsuarioCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UsuarioFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UsuarioCountAggregateInputType | true
    }

  export interface UsuarioDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Usuario'], meta: { name: 'Usuario' } }
    /**
     * Find zero or one Usuario that matches the filter.
     * @param {UsuarioFindUniqueArgs} args - Arguments to find a Usuario
     * @example
     * // Get one Usuario
     * const usuario = await prisma.usuario.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UsuarioFindUniqueArgs>(args: SelectSubset<T, UsuarioFindUniqueArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Usuario that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UsuarioFindUniqueOrThrowArgs} args - Arguments to find a Usuario
     * @example
     * // Get one Usuario
     * const usuario = await prisma.usuario.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UsuarioFindUniqueOrThrowArgs>(args: SelectSubset<T, UsuarioFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Usuario that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioFindFirstArgs} args - Arguments to find a Usuario
     * @example
     * // Get one Usuario
     * const usuario = await prisma.usuario.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UsuarioFindFirstArgs>(args?: SelectSubset<T, UsuarioFindFirstArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Usuario that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioFindFirstOrThrowArgs} args - Arguments to find a Usuario
     * @example
     * // Get one Usuario
     * const usuario = await prisma.usuario.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UsuarioFindFirstOrThrowArgs>(args?: SelectSubset<T, UsuarioFindFirstOrThrowArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Usuarios that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Usuarios
     * const usuarios = await prisma.usuario.findMany()
     * 
     * // Get first 10 Usuarios
     * const usuarios = await prisma.usuario.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const usuarioWithIdOnly = await prisma.usuario.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UsuarioFindManyArgs>(args?: SelectSubset<T, UsuarioFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Usuario.
     * @param {UsuarioCreateArgs} args - Arguments to create a Usuario.
     * @example
     * // Create one Usuario
     * const Usuario = await prisma.usuario.create({
     *   data: {
     *     // ... data to create a Usuario
     *   }
     * })
     * 
     */
    create<T extends UsuarioCreateArgs>(args: SelectSubset<T, UsuarioCreateArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Usuarios.
     * @param {UsuarioCreateManyArgs} args - Arguments to create many Usuarios.
     * @example
     * // Create many Usuarios
     * const usuario = await prisma.usuario.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UsuarioCreateManyArgs>(args?: SelectSubset<T, UsuarioCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Usuarios and returns the data saved in the database.
     * @param {UsuarioCreateManyAndReturnArgs} args - Arguments to create many Usuarios.
     * @example
     * // Create many Usuarios
     * const usuario = await prisma.usuario.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Usuarios and only return the `id`
     * const usuarioWithIdOnly = await prisma.usuario.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UsuarioCreateManyAndReturnArgs>(args?: SelectSubset<T, UsuarioCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Usuario.
     * @param {UsuarioDeleteArgs} args - Arguments to delete one Usuario.
     * @example
     * // Delete one Usuario
     * const Usuario = await prisma.usuario.delete({
     *   where: {
     *     // ... filter to delete one Usuario
     *   }
     * })
     * 
     */
    delete<T extends UsuarioDeleteArgs>(args: SelectSubset<T, UsuarioDeleteArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Usuario.
     * @param {UsuarioUpdateArgs} args - Arguments to update one Usuario.
     * @example
     * // Update one Usuario
     * const usuario = await prisma.usuario.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UsuarioUpdateArgs>(args: SelectSubset<T, UsuarioUpdateArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Usuarios.
     * @param {UsuarioDeleteManyArgs} args - Arguments to filter Usuarios to delete.
     * @example
     * // Delete a few Usuarios
     * const { count } = await prisma.usuario.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UsuarioDeleteManyArgs>(args?: SelectSubset<T, UsuarioDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Usuarios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Usuarios
     * const usuario = await prisma.usuario.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UsuarioUpdateManyArgs>(args: SelectSubset<T, UsuarioUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Usuarios and returns the data updated in the database.
     * @param {UsuarioUpdateManyAndReturnArgs} args - Arguments to update many Usuarios.
     * @example
     * // Update many Usuarios
     * const usuario = await prisma.usuario.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Usuarios and only return the `id`
     * const usuarioWithIdOnly = await prisma.usuario.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UsuarioUpdateManyAndReturnArgs>(args: SelectSubset<T, UsuarioUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Usuario.
     * @param {UsuarioUpsertArgs} args - Arguments to update or create a Usuario.
     * @example
     * // Update or create a Usuario
     * const usuario = await prisma.usuario.upsert({
     *   create: {
     *     // ... data to create a Usuario
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Usuario we want to update
     *   }
     * })
     */
    upsert<T extends UsuarioUpsertArgs>(args: SelectSubset<T, UsuarioUpsertArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Usuarios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioCountArgs} args - Arguments to filter Usuarios to count.
     * @example
     * // Count the number of Usuarios
     * const count = await prisma.usuario.count({
     *   where: {
     *     // ... the filter for the Usuarios we want to count
     *   }
     * })
    **/
    count<T extends UsuarioCountArgs>(
      args?: Subset<T, UsuarioCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UsuarioCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Usuario.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UsuarioAggregateArgs>(args: Subset<T, UsuarioAggregateArgs>): Prisma.PrismaPromise<GetUsuarioAggregateType<T>>

    /**
     * Group by Usuario.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UsuarioGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UsuarioGroupByArgs['orderBy'] }
        : { orderBy?: UsuarioGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UsuarioGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUsuarioGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Usuario model
   */
  readonly fields: UsuarioFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Usuario.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UsuarioClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    audios<T extends Usuario$audiosArgs<ExtArgs> = {}>(args?: Subset<T, Usuario$audiosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AudioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Usuario model
   */
  interface UsuarioFieldRefs {
    readonly id: FieldRef<"Usuario", 'Int'>
    readonly email: FieldRef<"Usuario", 'String'>
    readonly created_at: FieldRef<"Usuario", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Usuario findUnique
   */
  export type UsuarioFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter, which Usuario to fetch.
     */
    where: UsuarioWhereUniqueInput
  }

  /**
   * Usuario findUniqueOrThrow
   */
  export type UsuarioFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter, which Usuario to fetch.
     */
    where: UsuarioWhereUniqueInput
  }

  /**
   * Usuario findFirst
   */
  export type UsuarioFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter, which Usuario to fetch.
     */
    where?: UsuarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Usuarios to fetch.
     */
    orderBy?: UsuarioOrderByWithRelationInput | UsuarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Usuarios.
     */
    cursor?: UsuarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Usuarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Usuarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Usuarios.
     */
    distinct?: UsuarioScalarFieldEnum | UsuarioScalarFieldEnum[]
  }

  /**
   * Usuario findFirstOrThrow
   */
  export type UsuarioFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter, which Usuario to fetch.
     */
    where?: UsuarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Usuarios to fetch.
     */
    orderBy?: UsuarioOrderByWithRelationInput | UsuarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Usuarios.
     */
    cursor?: UsuarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Usuarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Usuarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Usuarios.
     */
    distinct?: UsuarioScalarFieldEnum | UsuarioScalarFieldEnum[]
  }

  /**
   * Usuario findMany
   */
  export type UsuarioFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter, which Usuarios to fetch.
     */
    where?: UsuarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Usuarios to fetch.
     */
    orderBy?: UsuarioOrderByWithRelationInput | UsuarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Usuarios.
     */
    cursor?: UsuarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Usuarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Usuarios.
     */
    skip?: number
    distinct?: UsuarioScalarFieldEnum | UsuarioScalarFieldEnum[]
  }

  /**
   * Usuario create
   */
  export type UsuarioCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * The data needed to create a Usuario.
     */
    data: XOR<UsuarioCreateInput, UsuarioUncheckedCreateInput>
  }

  /**
   * Usuario createMany
   */
  export type UsuarioCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Usuarios.
     */
    data: UsuarioCreateManyInput | UsuarioCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Usuario createManyAndReturn
   */
  export type UsuarioCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * The data used to create many Usuarios.
     */
    data: UsuarioCreateManyInput | UsuarioCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Usuario update
   */
  export type UsuarioUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * The data needed to update a Usuario.
     */
    data: XOR<UsuarioUpdateInput, UsuarioUncheckedUpdateInput>
    /**
     * Choose, which Usuario to update.
     */
    where: UsuarioWhereUniqueInput
  }

  /**
   * Usuario updateMany
   */
  export type UsuarioUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Usuarios.
     */
    data: XOR<UsuarioUpdateManyMutationInput, UsuarioUncheckedUpdateManyInput>
    /**
     * Filter which Usuarios to update
     */
    where?: UsuarioWhereInput
    /**
     * Limit how many Usuarios to update.
     */
    limit?: number
  }

  /**
   * Usuario updateManyAndReturn
   */
  export type UsuarioUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * The data used to update Usuarios.
     */
    data: XOR<UsuarioUpdateManyMutationInput, UsuarioUncheckedUpdateManyInput>
    /**
     * Filter which Usuarios to update
     */
    where?: UsuarioWhereInput
    /**
     * Limit how many Usuarios to update.
     */
    limit?: number
  }

  /**
   * Usuario upsert
   */
  export type UsuarioUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * The filter to search for the Usuario to update in case it exists.
     */
    where: UsuarioWhereUniqueInput
    /**
     * In case the Usuario found by the `where` argument doesn't exist, create a new Usuario with this data.
     */
    create: XOR<UsuarioCreateInput, UsuarioUncheckedCreateInput>
    /**
     * In case the Usuario was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UsuarioUpdateInput, UsuarioUncheckedUpdateInput>
  }

  /**
   * Usuario delete
   */
  export type UsuarioDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter which Usuario to delete.
     */
    where: UsuarioWhereUniqueInput
  }

  /**
   * Usuario deleteMany
   */
  export type UsuarioDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Usuarios to delete
     */
    where?: UsuarioWhereInput
    /**
     * Limit how many Usuarios to delete.
     */
    limit?: number
  }

  /**
   * Usuario.audios
   */
  export type Usuario$audiosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Audio
     */
    select?: AudioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Audio
     */
    omit?: AudioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AudioInclude<ExtArgs> | null
    where?: AudioWhereInput
    orderBy?: AudioOrderByWithRelationInput | AudioOrderByWithRelationInput[]
    cursor?: AudioWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AudioScalarFieldEnum | AudioScalarFieldEnum[]
  }

  /**
   * Usuario without action
   */
  export type UsuarioDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
  }


  /**
   * Model Audio
   */

  export type AggregateAudio = {
    _count: AudioCountAggregateOutputType | null
    _avg: AudioAvgAggregateOutputType | null
    _sum: AudioSumAggregateOutputType | null
    _min: AudioMinAggregateOutputType | null
    _max: AudioMaxAggregateOutputType | null
  }

  export type AudioAvgAggregateOutputType = {
    usuario_id: number | null
    duracion: number | null
  }

  export type AudioSumAggregateOutputType = {
    usuario_id: number | null
    duracion: number | null
  }

  export type AudioMinAggregateOutputType = {
    id: string | null
    usuario_id: number | null
    titulo: string | null
    duracion: number | null
    audio_url: string | null
    creado: Date | null
  }

  export type AudioMaxAggregateOutputType = {
    id: string | null
    usuario_id: number | null
    titulo: string | null
    duracion: number | null
    audio_url: string | null
    creado: Date | null
  }

  export type AudioCountAggregateOutputType = {
    id: number
    usuario_id: number
    titulo: number
    duracion: number
    audio_url: number
    creado: number
    _all: number
  }


  export type AudioAvgAggregateInputType = {
    usuario_id?: true
    duracion?: true
  }

  export type AudioSumAggregateInputType = {
    usuario_id?: true
    duracion?: true
  }

  export type AudioMinAggregateInputType = {
    id?: true
    usuario_id?: true
    titulo?: true
    duracion?: true
    audio_url?: true
    creado?: true
  }

  export type AudioMaxAggregateInputType = {
    id?: true
    usuario_id?: true
    titulo?: true
    duracion?: true
    audio_url?: true
    creado?: true
  }

  export type AudioCountAggregateInputType = {
    id?: true
    usuario_id?: true
    titulo?: true
    duracion?: true
    audio_url?: true
    creado?: true
    _all?: true
  }

  export type AudioAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Audio to aggregate.
     */
    where?: AudioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Audio to fetch.
     */
    orderBy?: AudioOrderByWithRelationInput | AudioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AudioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Audio from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Audio.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Audio
    **/
    _count?: true | AudioCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AudioAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AudioSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AudioMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AudioMaxAggregateInputType
  }

  export type GetAudioAggregateType<T extends AudioAggregateArgs> = {
        [P in keyof T & keyof AggregateAudio]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAudio[P]>
      : GetScalarType<T[P], AggregateAudio[P]>
  }




  export type AudioGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AudioWhereInput
    orderBy?: AudioOrderByWithAggregationInput | AudioOrderByWithAggregationInput[]
    by: AudioScalarFieldEnum[] | AudioScalarFieldEnum
    having?: AudioScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AudioCountAggregateInputType | true
    _avg?: AudioAvgAggregateInputType
    _sum?: AudioSumAggregateInputType
    _min?: AudioMinAggregateInputType
    _max?: AudioMaxAggregateInputType
  }

  export type AudioGroupByOutputType = {
    id: string
    usuario_id: number
    titulo: string | null
    duracion: number
    audio_url: string
    creado: Date
    _count: AudioCountAggregateOutputType | null
    _avg: AudioAvgAggregateOutputType | null
    _sum: AudioSumAggregateOutputType | null
    _min: AudioMinAggregateOutputType | null
    _max: AudioMaxAggregateOutputType | null
  }

  type GetAudioGroupByPayload<T extends AudioGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AudioGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AudioGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AudioGroupByOutputType[P]>
            : GetScalarType<T[P], AudioGroupByOutputType[P]>
        }
      >
    >


  export type AudioSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    usuario_id?: boolean
    titulo?: boolean
    duracion?: boolean
    audio_url?: boolean
    creado?: boolean
    usuario?: boolean | UsuarioDefaultArgs<ExtArgs>
    apuntes?: boolean | Audio$apuntesArgs<ExtArgs>
    _count?: boolean | AudioCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["audio"]>

  export type AudioSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    usuario_id?: boolean
    titulo?: boolean
    duracion?: boolean
    audio_url?: boolean
    creado?: boolean
    usuario?: boolean | UsuarioDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["audio"]>

  export type AudioSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    usuario_id?: boolean
    titulo?: boolean
    duracion?: boolean
    audio_url?: boolean
    creado?: boolean
    usuario?: boolean | UsuarioDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["audio"]>

  export type AudioSelectScalar = {
    id?: boolean
    usuario_id?: boolean
    titulo?: boolean
    duracion?: boolean
    audio_url?: boolean
    creado?: boolean
  }

  export type AudioOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "usuario_id" | "titulo" | "duracion" | "audio_url" | "creado", ExtArgs["result"]["audio"]>
  export type AudioInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    usuario?: boolean | UsuarioDefaultArgs<ExtArgs>
    apuntes?: boolean | Audio$apuntesArgs<ExtArgs>
    _count?: boolean | AudioCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type AudioIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    usuario?: boolean | UsuarioDefaultArgs<ExtArgs>
  }
  export type AudioIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    usuario?: boolean | UsuarioDefaultArgs<ExtArgs>
  }

  export type $AudioPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Audio"
    objects: {
      usuario: Prisma.$UsuarioPayload<ExtArgs>
      apuntes: Prisma.$ApuntePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      usuario_id: number
      titulo: string | null
      duracion: number
      audio_url: string
      creado: Date
    }, ExtArgs["result"]["audio"]>
    composites: {}
  }

  type AudioGetPayload<S extends boolean | null | undefined | AudioDefaultArgs> = $Result.GetResult<Prisma.$AudioPayload, S>

  type AudioCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AudioFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AudioCountAggregateInputType | true
    }

  export interface AudioDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Audio'], meta: { name: 'Audio' } }
    /**
     * Find zero or one Audio that matches the filter.
     * @param {AudioFindUniqueArgs} args - Arguments to find a Audio
     * @example
     * // Get one Audio
     * const audio = await prisma.audio.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AudioFindUniqueArgs>(args: SelectSubset<T, AudioFindUniqueArgs<ExtArgs>>): Prisma__AudioClient<$Result.GetResult<Prisma.$AudioPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Audio that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AudioFindUniqueOrThrowArgs} args - Arguments to find a Audio
     * @example
     * // Get one Audio
     * const audio = await prisma.audio.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AudioFindUniqueOrThrowArgs>(args: SelectSubset<T, AudioFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AudioClient<$Result.GetResult<Prisma.$AudioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Audio that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AudioFindFirstArgs} args - Arguments to find a Audio
     * @example
     * // Get one Audio
     * const audio = await prisma.audio.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AudioFindFirstArgs>(args?: SelectSubset<T, AudioFindFirstArgs<ExtArgs>>): Prisma__AudioClient<$Result.GetResult<Prisma.$AudioPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Audio that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AudioFindFirstOrThrowArgs} args - Arguments to find a Audio
     * @example
     * // Get one Audio
     * const audio = await prisma.audio.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AudioFindFirstOrThrowArgs>(args?: SelectSubset<T, AudioFindFirstOrThrowArgs<ExtArgs>>): Prisma__AudioClient<$Result.GetResult<Prisma.$AudioPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Audio that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AudioFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Audio
     * const audio = await prisma.audio.findMany()
     * 
     * // Get first 10 Audio
     * const audio = await prisma.audio.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const audioWithIdOnly = await prisma.audio.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AudioFindManyArgs>(args?: SelectSubset<T, AudioFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AudioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Audio.
     * @param {AudioCreateArgs} args - Arguments to create a Audio.
     * @example
     * // Create one Audio
     * const Audio = await prisma.audio.create({
     *   data: {
     *     // ... data to create a Audio
     *   }
     * })
     * 
     */
    create<T extends AudioCreateArgs>(args: SelectSubset<T, AudioCreateArgs<ExtArgs>>): Prisma__AudioClient<$Result.GetResult<Prisma.$AudioPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Audio.
     * @param {AudioCreateManyArgs} args - Arguments to create many Audio.
     * @example
     * // Create many Audio
     * const audio = await prisma.audio.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AudioCreateManyArgs>(args?: SelectSubset<T, AudioCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Audio and returns the data saved in the database.
     * @param {AudioCreateManyAndReturnArgs} args - Arguments to create many Audio.
     * @example
     * // Create many Audio
     * const audio = await prisma.audio.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Audio and only return the `id`
     * const audioWithIdOnly = await prisma.audio.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AudioCreateManyAndReturnArgs>(args?: SelectSubset<T, AudioCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AudioPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Audio.
     * @param {AudioDeleteArgs} args - Arguments to delete one Audio.
     * @example
     * // Delete one Audio
     * const Audio = await prisma.audio.delete({
     *   where: {
     *     // ... filter to delete one Audio
     *   }
     * })
     * 
     */
    delete<T extends AudioDeleteArgs>(args: SelectSubset<T, AudioDeleteArgs<ExtArgs>>): Prisma__AudioClient<$Result.GetResult<Prisma.$AudioPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Audio.
     * @param {AudioUpdateArgs} args - Arguments to update one Audio.
     * @example
     * // Update one Audio
     * const audio = await prisma.audio.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AudioUpdateArgs>(args: SelectSubset<T, AudioUpdateArgs<ExtArgs>>): Prisma__AudioClient<$Result.GetResult<Prisma.$AudioPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Audio.
     * @param {AudioDeleteManyArgs} args - Arguments to filter Audio to delete.
     * @example
     * // Delete a few Audio
     * const { count } = await prisma.audio.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AudioDeleteManyArgs>(args?: SelectSubset<T, AudioDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Audio.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AudioUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Audio
     * const audio = await prisma.audio.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AudioUpdateManyArgs>(args: SelectSubset<T, AudioUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Audio and returns the data updated in the database.
     * @param {AudioUpdateManyAndReturnArgs} args - Arguments to update many Audio.
     * @example
     * // Update many Audio
     * const audio = await prisma.audio.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Audio and only return the `id`
     * const audioWithIdOnly = await prisma.audio.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AudioUpdateManyAndReturnArgs>(args: SelectSubset<T, AudioUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AudioPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Audio.
     * @param {AudioUpsertArgs} args - Arguments to update or create a Audio.
     * @example
     * // Update or create a Audio
     * const audio = await prisma.audio.upsert({
     *   create: {
     *     // ... data to create a Audio
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Audio we want to update
     *   }
     * })
     */
    upsert<T extends AudioUpsertArgs>(args: SelectSubset<T, AudioUpsertArgs<ExtArgs>>): Prisma__AudioClient<$Result.GetResult<Prisma.$AudioPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Audio.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AudioCountArgs} args - Arguments to filter Audio to count.
     * @example
     * // Count the number of Audio
     * const count = await prisma.audio.count({
     *   where: {
     *     // ... the filter for the Audio we want to count
     *   }
     * })
    **/
    count<T extends AudioCountArgs>(
      args?: Subset<T, AudioCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AudioCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Audio.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AudioAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AudioAggregateArgs>(args: Subset<T, AudioAggregateArgs>): Prisma.PrismaPromise<GetAudioAggregateType<T>>

    /**
     * Group by Audio.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AudioGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AudioGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AudioGroupByArgs['orderBy'] }
        : { orderBy?: AudioGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AudioGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAudioGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Audio model
   */
  readonly fields: AudioFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Audio.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AudioClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    usuario<T extends UsuarioDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UsuarioDefaultArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    apuntes<T extends Audio$apuntesArgs<ExtArgs> = {}>(args?: Subset<T, Audio$apuntesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ApuntePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Audio model
   */
  interface AudioFieldRefs {
    readonly id: FieldRef<"Audio", 'String'>
    readonly usuario_id: FieldRef<"Audio", 'Int'>
    readonly titulo: FieldRef<"Audio", 'String'>
    readonly duracion: FieldRef<"Audio", 'Int'>
    readonly audio_url: FieldRef<"Audio", 'String'>
    readonly creado: FieldRef<"Audio", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Audio findUnique
   */
  export type AudioFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Audio
     */
    select?: AudioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Audio
     */
    omit?: AudioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AudioInclude<ExtArgs> | null
    /**
     * Filter, which Audio to fetch.
     */
    where: AudioWhereUniqueInput
  }

  /**
   * Audio findUniqueOrThrow
   */
  export type AudioFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Audio
     */
    select?: AudioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Audio
     */
    omit?: AudioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AudioInclude<ExtArgs> | null
    /**
     * Filter, which Audio to fetch.
     */
    where: AudioWhereUniqueInput
  }

  /**
   * Audio findFirst
   */
  export type AudioFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Audio
     */
    select?: AudioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Audio
     */
    omit?: AudioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AudioInclude<ExtArgs> | null
    /**
     * Filter, which Audio to fetch.
     */
    where?: AudioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Audio to fetch.
     */
    orderBy?: AudioOrderByWithRelationInput | AudioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Audio.
     */
    cursor?: AudioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Audio from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Audio.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Audio.
     */
    distinct?: AudioScalarFieldEnum | AudioScalarFieldEnum[]
  }

  /**
   * Audio findFirstOrThrow
   */
  export type AudioFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Audio
     */
    select?: AudioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Audio
     */
    omit?: AudioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AudioInclude<ExtArgs> | null
    /**
     * Filter, which Audio to fetch.
     */
    where?: AudioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Audio to fetch.
     */
    orderBy?: AudioOrderByWithRelationInput | AudioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Audio.
     */
    cursor?: AudioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Audio from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Audio.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Audio.
     */
    distinct?: AudioScalarFieldEnum | AudioScalarFieldEnum[]
  }

  /**
   * Audio findMany
   */
  export type AudioFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Audio
     */
    select?: AudioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Audio
     */
    omit?: AudioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AudioInclude<ExtArgs> | null
    /**
     * Filter, which Audio to fetch.
     */
    where?: AudioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Audio to fetch.
     */
    orderBy?: AudioOrderByWithRelationInput | AudioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Audio.
     */
    cursor?: AudioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Audio from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Audio.
     */
    skip?: number
    distinct?: AudioScalarFieldEnum | AudioScalarFieldEnum[]
  }

  /**
   * Audio create
   */
  export type AudioCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Audio
     */
    select?: AudioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Audio
     */
    omit?: AudioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AudioInclude<ExtArgs> | null
    /**
     * The data needed to create a Audio.
     */
    data: XOR<AudioCreateInput, AudioUncheckedCreateInput>
  }

  /**
   * Audio createMany
   */
  export type AudioCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Audio.
     */
    data: AudioCreateManyInput | AudioCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Audio createManyAndReturn
   */
  export type AudioCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Audio
     */
    select?: AudioSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Audio
     */
    omit?: AudioOmit<ExtArgs> | null
    /**
     * The data used to create many Audio.
     */
    data: AudioCreateManyInput | AudioCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AudioIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Audio update
   */
  export type AudioUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Audio
     */
    select?: AudioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Audio
     */
    omit?: AudioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AudioInclude<ExtArgs> | null
    /**
     * The data needed to update a Audio.
     */
    data: XOR<AudioUpdateInput, AudioUncheckedUpdateInput>
    /**
     * Choose, which Audio to update.
     */
    where: AudioWhereUniqueInput
  }

  /**
   * Audio updateMany
   */
  export type AudioUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Audio.
     */
    data: XOR<AudioUpdateManyMutationInput, AudioUncheckedUpdateManyInput>
    /**
     * Filter which Audio to update
     */
    where?: AudioWhereInput
    /**
     * Limit how many Audio to update.
     */
    limit?: number
  }

  /**
   * Audio updateManyAndReturn
   */
  export type AudioUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Audio
     */
    select?: AudioSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Audio
     */
    omit?: AudioOmit<ExtArgs> | null
    /**
     * The data used to update Audio.
     */
    data: XOR<AudioUpdateManyMutationInput, AudioUncheckedUpdateManyInput>
    /**
     * Filter which Audio to update
     */
    where?: AudioWhereInput
    /**
     * Limit how many Audio to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AudioIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Audio upsert
   */
  export type AudioUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Audio
     */
    select?: AudioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Audio
     */
    omit?: AudioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AudioInclude<ExtArgs> | null
    /**
     * The filter to search for the Audio to update in case it exists.
     */
    where: AudioWhereUniqueInput
    /**
     * In case the Audio found by the `where` argument doesn't exist, create a new Audio with this data.
     */
    create: XOR<AudioCreateInput, AudioUncheckedCreateInput>
    /**
     * In case the Audio was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AudioUpdateInput, AudioUncheckedUpdateInput>
  }

  /**
   * Audio delete
   */
  export type AudioDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Audio
     */
    select?: AudioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Audio
     */
    omit?: AudioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AudioInclude<ExtArgs> | null
    /**
     * Filter which Audio to delete.
     */
    where: AudioWhereUniqueInput
  }

  /**
   * Audio deleteMany
   */
  export type AudioDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Audio to delete
     */
    where?: AudioWhereInput
    /**
     * Limit how many Audio to delete.
     */
    limit?: number
  }

  /**
   * Audio.apuntes
   */
  export type Audio$apuntesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Apunte
     */
    select?: ApunteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Apunte
     */
    omit?: ApunteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApunteInclude<ExtArgs> | null
    where?: ApunteWhereInput
    orderBy?: ApunteOrderByWithRelationInput | ApunteOrderByWithRelationInput[]
    cursor?: ApunteWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ApunteScalarFieldEnum | ApunteScalarFieldEnum[]
  }

  /**
   * Audio without action
   */
  export type AudioDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Audio
     */
    select?: AudioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Audio
     */
    omit?: AudioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AudioInclude<ExtArgs> | null
  }


  /**
   * Model Apunte
   */

  export type AggregateApunte = {
    _count: ApunteCountAggregateOutputType | null
    _avg: ApunteAvgAggregateOutputType | null
    _sum: ApunteSumAggregateOutputType | null
    _min: ApunteMinAggregateOutputType | null
    _max: ApunteMaxAggregateOutputType | null
  }

  export type ApunteAvgAggregateOutputType = {
    timestamp_seconds: number | null
  }

  export type ApunteSumAggregateOutputType = {
    timestamp_seconds: number | null
  }

  export type ApunteMinAggregateOutputType = {
    id: string | null
    audio_id: string | null
    timestamp_seconds: number | null
    titulo: string | null
    contenido: string | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type ApunteMaxAggregateOutputType = {
    id: string | null
    audio_id: string | null
    timestamp_seconds: number | null
    titulo: string | null
    contenido: string | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type ApunteCountAggregateOutputType = {
    id: number
    audio_id: number
    timestamp_seconds: number
    titulo: number
    contenido: number
    created_at: number
    updated_at: number
    _all: number
  }


  export type ApunteAvgAggregateInputType = {
    timestamp_seconds?: true
  }

  export type ApunteSumAggregateInputType = {
    timestamp_seconds?: true
  }

  export type ApunteMinAggregateInputType = {
    id?: true
    audio_id?: true
    timestamp_seconds?: true
    titulo?: true
    contenido?: true
    created_at?: true
    updated_at?: true
  }

  export type ApunteMaxAggregateInputType = {
    id?: true
    audio_id?: true
    timestamp_seconds?: true
    titulo?: true
    contenido?: true
    created_at?: true
    updated_at?: true
  }

  export type ApunteCountAggregateInputType = {
    id?: true
    audio_id?: true
    timestamp_seconds?: true
    titulo?: true
    contenido?: true
    created_at?: true
    updated_at?: true
    _all?: true
  }

  export type ApunteAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Apunte to aggregate.
     */
    where?: ApunteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Apuntes to fetch.
     */
    orderBy?: ApunteOrderByWithRelationInput | ApunteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ApunteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Apuntes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Apuntes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Apuntes
    **/
    _count?: true | ApunteCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ApunteAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ApunteSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ApunteMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ApunteMaxAggregateInputType
  }

  export type GetApunteAggregateType<T extends ApunteAggregateArgs> = {
        [P in keyof T & keyof AggregateApunte]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateApunte[P]>
      : GetScalarType<T[P], AggregateApunte[P]>
  }




  export type ApunteGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ApunteWhereInput
    orderBy?: ApunteOrderByWithAggregationInput | ApunteOrderByWithAggregationInput[]
    by: ApunteScalarFieldEnum[] | ApunteScalarFieldEnum
    having?: ApunteScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ApunteCountAggregateInputType | true
    _avg?: ApunteAvgAggregateInputType
    _sum?: ApunteSumAggregateInputType
    _min?: ApunteMinAggregateInputType
    _max?: ApunteMaxAggregateInputType
  }

  export type ApunteGroupByOutputType = {
    id: string
    audio_id: string
    timestamp_seconds: number
    titulo: string | null
    contenido: string | null
    created_at: Date
    updated_at: Date
    _count: ApunteCountAggregateOutputType | null
    _avg: ApunteAvgAggregateOutputType | null
    _sum: ApunteSumAggregateOutputType | null
    _min: ApunteMinAggregateOutputType | null
    _max: ApunteMaxAggregateOutputType | null
  }

  type GetApunteGroupByPayload<T extends ApunteGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ApunteGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ApunteGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ApunteGroupByOutputType[P]>
            : GetScalarType<T[P], ApunteGroupByOutputType[P]>
        }
      >
    >


  export type ApunteSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    audio_id?: boolean
    timestamp_seconds?: boolean
    titulo?: boolean
    contenido?: boolean
    created_at?: boolean
    updated_at?: boolean
    audio?: boolean | AudioDefaultArgs<ExtArgs>
    canvas?: boolean | Apunte$canvasArgs<ExtArgs>
    _count?: boolean | ApunteCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["apunte"]>

  export type ApunteSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    audio_id?: boolean
    timestamp_seconds?: boolean
    titulo?: boolean
    contenido?: boolean
    created_at?: boolean
    updated_at?: boolean
    audio?: boolean | AudioDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["apunte"]>

  export type ApunteSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    audio_id?: boolean
    timestamp_seconds?: boolean
    titulo?: boolean
    contenido?: boolean
    created_at?: boolean
    updated_at?: boolean
    audio?: boolean | AudioDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["apunte"]>

  export type ApunteSelectScalar = {
    id?: boolean
    audio_id?: boolean
    timestamp_seconds?: boolean
    titulo?: boolean
    contenido?: boolean
    created_at?: boolean
    updated_at?: boolean
  }

  export type ApunteOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "audio_id" | "timestamp_seconds" | "titulo" | "contenido" | "created_at" | "updated_at", ExtArgs["result"]["apunte"]>
  export type ApunteInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    audio?: boolean | AudioDefaultArgs<ExtArgs>
    canvas?: boolean | Apunte$canvasArgs<ExtArgs>
    _count?: boolean | ApunteCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ApunteIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    audio?: boolean | AudioDefaultArgs<ExtArgs>
  }
  export type ApunteIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    audio?: boolean | AudioDefaultArgs<ExtArgs>
  }

  export type $ApuntePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Apunte"
    objects: {
      audio: Prisma.$AudioPayload<ExtArgs>
      canvas: Prisma.$CanvasPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      audio_id: string
      timestamp_seconds: number
      titulo: string | null
      contenido: string | null
      created_at: Date
      updated_at: Date
    }, ExtArgs["result"]["apunte"]>
    composites: {}
  }

  type ApunteGetPayload<S extends boolean | null | undefined | ApunteDefaultArgs> = $Result.GetResult<Prisma.$ApuntePayload, S>

  type ApunteCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ApunteFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ApunteCountAggregateInputType | true
    }

  export interface ApunteDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Apunte'], meta: { name: 'Apunte' } }
    /**
     * Find zero or one Apunte that matches the filter.
     * @param {ApunteFindUniqueArgs} args - Arguments to find a Apunte
     * @example
     * // Get one Apunte
     * const apunte = await prisma.apunte.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ApunteFindUniqueArgs>(args: SelectSubset<T, ApunteFindUniqueArgs<ExtArgs>>): Prisma__ApunteClient<$Result.GetResult<Prisma.$ApuntePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Apunte that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ApunteFindUniqueOrThrowArgs} args - Arguments to find a Apunte
     * @example
     * // Get one Apunte
     * const apunte = await prisma.apunte.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ApunteFindUniqueOrThrowArgs>(args: SelectSubset<T, ApunteFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ApunteClient<$Result.GetResult<Prisma.$ApuntePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Apunte that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApunteFindFirstArgs} args - Arguments to find a Apunte
     * @example
     * // Get one Apunte
     * const apunte = await prisma.apunte.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ApunteFindFirstArgs>(args?: SelectSubset<T, ApunteFindFirstArgs<ExtArgs>>): Prisma__ApunteClient<$Result.GetResult<Prisma.$ApuntePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Apunte that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApunteFindFirstOrThrowArgs} args - Arguments to find a Apunte
     * @example
     * // Get one Apunte
     * const apunte = await prisma.apunte.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ApunteFindFirstOrThrowArgs>(args?: SelectSubset<T, ApunteFindFirstOrThrowArgs<ExtArgs>>): Prisma__ApunteClient<$Result.GetResult<Prisma.$ApuntePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Apuntes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApunteFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Apuntes
     * const apuntes = await prisma.apunte.findMany()
     * 
     * // Get first 10 Apuntes
     * const apuntes = await prisma.apunte.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const apunteWithIdOnly = await prisma.apunte.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ApunteFindManyArgs>(args?: SelectSubset<T, ApunteFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ApuntePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Apunte.
     * @param {ApunteCreateArgs} args - Arguments to create a Apunte.
     * @example
     * // Create one Apunte
     * const Apunte = await prisma.apunte.create({
     *   data: {
     *     // ... data to create a Apunte
     *   }
     * })
     * 
     */
    create<T extends ApunteCreateArgs>(args: SelectSubset<T, ApunteCreateArgs<ExtArgs>>): Prisma__ApunteClient<$Result.GetResult<Prisma.$ApuntePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Apuntes.
     * @param {ApunteCreateManyArgs} args - Arguments to create many Apuntes.
     * @example
     * // Create many Apuntes
     * const apunte = await prisma.apunte.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ApunteCreateManyArgs>(args?: SelectSubset<T, ApunteCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Apuntes and returns the data saved in the database.
     * @param {ApunteCreateManyAndReturnArgs} args - Arguments to create many Apuntes.
     * @example
     * // Create many Apuntes
     * const apunte = await prisma.apunte.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Apuntes and only return the `id`
     * const apunteWithIdOnly = await prisma.apunte.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ApunteCreateManyAndReturnArgs>(args?: SelectSubset<T, ApunteCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ApuntePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Apunte.
     * @param {ApunteDeleteArgs} args - Arguments to delete one Apunte.
     * @example
     * // Delete one Apunte
     * const Apunte = await prisma.apunte.delete({
     *   where: {
     *     // ... filter to delete one Apunte
     *   }
     * })
     * 
     */
    delete<T extends ApunteDeleteArgs>(args: SelectSubset<T, ApunteDeleteArgs<ExtArgs>>): Prisma__ApunteClient<$Result.GetResult<Prisma.$ApuntePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Apunte.
     * @param {ApunteUpdateArgs} args - Arguments to update one Apunte.
     * @example
     * // Update one Apunte
     * const apunte = await prisma.apunte.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ApunteUpdateArgs>(args: SelectSubset<T, ApunteUpdateArgs<ExtArgs>>): Prisma__ApunteClient<$Result.GetResult<Prisma.$ApuntePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Apuntes.
     * @param {ApunteDeleteManyArgs} args - Arguments to filter Apuntes to delete.
     * @example
     * // Delete a few Apuntes
     * const { count } = await prisma.apunte.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ApunteDeleteManyArgs>(args?: SelectSubset<T, ApunteDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Apuntes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApunteUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Apuntes
     * const apunte = await prisma.apunte.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ApunteUpdateManyArgs>(args: SelectSubset<T, ApunteUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Apuntes and returns the data updated in the database.
     * @param {ApunteUpdateManyAndReturnArgs} args - Arguments to update many Apuntes.
     * @example
     * // Update many Apuntes
     * const apunte = await prisma.apunte.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Apuntes and only return the `id`
     * const apunteWithIdOnly = await prisma.apunte.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ApunteUpdateManyAndReturnArgs>(args: SelectSubset<T, ApunteUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ApuntePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Apunte.
     * @param {ApunteUpsertArgs} args - Arguments to update or create a Apunte.
     * @example
     * // Update or create a Apunte
     * const apunte = await prisma.apunte.upsert({
     *   create: {
     *     // ... data to create a Apunte
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Apunte we want to update
     *   }
     * })
     */
    upsert<T extends ApunteUpsertArgs>(args: SelectSubset<T, ApunteUpsertArgs<ExtArgs>>): Prisma__ApunteClient<$Result.GetResult<Prisma.$ApuntePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Apuntes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApunteCountArgs} args - Arguments to filter Apuntes to count.
     * @example
     * // Count the number of Apuntes
     * const count = await prisma.apunte.count({
     *   where: {
     *     // ... the filter for the Apuntes we want to count
     *   }
     * })
    **/
    count<T extends ApunteCountArgs>(
      args?: Subset<T, ApunteCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ApunteCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Apunte.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApunteAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ApunteAggregateArgs>(args: Subset<T, ApunteAggregateArgs>): Prisma.PrismaPromise<GetApunteAggregateType<T>>

    /**
     * Group by Apunte.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApunteGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ApunteGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ApunteGroupByArgs['orderBy'] }
        : { orderBy?: ApunteGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ApunteGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetApunteGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Apunte model
   */
  readonly fields: ApunteFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Apunte.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ApunteClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    audio<T extends AudioDefaultArgs<ExtArgs> = {}>(args?: Subset<T, AudioDefaultArgs<ExtArgs>>): Prisma__AudioClient<$Result.GetResult<Prisma.$AudioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    canvas<T extends Apunte$canvasArgs<ExtArgs> = {}>(args?: Subset<T, Apunte$canvasArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CanvasPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Apunte model
   */
  interface ApunteFieldRefs {
    readonly id: FieldRef<"Apunte", 'String'>
    readonly audio_id: FieldRef<"Apunte", 'String'>
    readonly timestamp_seconds: FieldRef<"Apunte", 'Int'>
    readonly titulo: FieldRef<"Apunte", 'String'>
    readonly contenido: FieldRef<"Apunte", 'String'>
    readonly created_at: FieldRef<"Apunte", 'DateTime'>
    readonly updated_at: FieldRef<"Apunte", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Apunte findUnique
   */
  export type ApunteFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Apunte
     */
    select?: ApunteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Apunte
     */
    omit?: ApunteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApunteInclude<ExtArgs> | null
    /**
     * Filter, which Apunte to fetch.
     */
    where: ApunteWhereUniqueInput
  }

  /**
   * Apunte findUniqueOrThrow
   */
  export type ApunteFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Apunte
     */
    select?: ApunteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Apunte
     */
    omit?: ApunteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApunteInclude<ExtArgs> | null
    /**
     * Filter, which Apunte to fetch.
     */
    where: ApunteWhereUniqueInput
  }

  /**
   * Apunte findFirst
   */
  export type ApunteFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Apunte
     */
    select?: ApunteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Apunte
     */
    omit?: ApunteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApunteInclude<ExtArgs> | null
    /**
     * Filter, which Apunte to fetch.
     */
    where?: ApunteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Apuntes to fetch.
     */
    orderBy?: ApunteOrderByWithRelationInput | ApunteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Apuntes.
     */
    cursor?: ApunteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Apuntes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Apuntes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Apuntes.
     */
    distinct?: ApunteScalarFieldEnum | ApunteScalarFieldEnum[]
  }

  /**
   * Apunte findFirstOrThrow
   */
  export type ApunteFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Apunte
     */
    select?: ApunteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Apunte
     */
    omit?: ApunteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApunteInclude<ExtArgs> | null
    /**
     * Filter, which Apunte to fetch.
     */
    where?: ApunteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Apuntes to fetch.
     */
    orderBy?: ApunteOrderByWithRelationInput | ApunteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Apuntes.
     */
    cursor?: ApunteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Apuntes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Apuntes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Apuntes.
     */
    distinct?: ApunteScalarFieldEnum | ApunteScalarFieldEnum[]
  }

  /**
   * Apunte findMany
   */
  export type ApunteFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Apunte
     */
    select?: ApunteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Apunte
     */
    omit?: ApunteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApunteInclude<ExtArgs> | null
    /**
     * Filter, which Apuntes to fetch.
     */
    where?: ApunteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Apuntes to fetch.
     */
    orderBy?: ApunteOrderByWithRelationInput | ApunteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Apuntes.
     */
    cursor?: ApunteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Apuntes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Apuntes.
     */
    skip?: number
    distinct?: ApunteScalarFieldEnum | ApunteScalarFieldEnum[]
  }

  /**
   * Apunte create
   */
  export type ApunteCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Apunte
     */
    select?: ApunteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Apunte
     */
    omit?: ApunteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApunteInclude<ExtArgs> | null
    /**
     * The data needed to create a Apunte.
     */
    data: XOR<ApunteCreateInput, ApunteUncheckedCreateInput>
  }

  /**
   * Apunte createMany
   */
  export type ApunteCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Apuntes.
     */
    data: ApunteCreateManyInput | ApunteCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Apunte createManyAndReturn
   */
  export type ApunteCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Apunte
     */
    select?: ApunteSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Apunte
     */
    omit?: ApunteOmit<ExtArgs> | null
    /**
     * The data used to create many Apuntes.
     */
    data: ApunteCreateManyInput | ApunteCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApunteIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Apunte update
   */
  export type ApunteUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Apunte
     */
    select?: ApunteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Apunte
     */
    omit?: ApunteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApunteInclude<ExtArgs> | null
    /**
     * The data needed to update a Apunte.
     */
    data: XOR<ApunteUpdateInput, ApunteUncheckedUpdateInput>
    /**
     * Choose, which Apunte to update.
     */
    where: ApunteWhereUniqueInput
  }

  /**
   * Apunte updateMany
   */
  export type ApunteUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Apuntes.
     */
    data: XOR<ApunteUpdateManyMutationInput, ApunteUncheckedUpdateManyInput>
    /**
     * Filter which Apuntes to update
     */
    where?: ApunteWhereInput
    /**
     * Limit how many Apuntes to update.
     */
    limit?: number
  }

  /**
   * Apunte updateManyAndReturn
   */
  export type ApunteUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Apunte
     */
    select?: ApunteSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Apunte
     */
    omit?: ApunteOmit<ExtArgs> | null
    /**
     * The data used to update Apuntes.
     */
    data: XOR<ApunteUpdateManyMutationInput, ApunteUncheckedUpdateManyInput>
    /**
     * Filter which Apuntes to update
     */
    where?: ApunteWhereInput
    /**
     * Limit how many Apuntes to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApunteIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Apunte upsert
   */
  export type ApunteUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Apunte
     */
    select?: ApunteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Apunte
     */
    omit?: ApunteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApunteInclude<ExtArgs> | null
    /**
     * The filter to search for the Apunte to update in case it exists.
     */
    where: ApunteWhereUniqueInput
    /**
     * In case the Apunte found by the `where` argument doesn't exist, create a new Apunte with this data.
     */
    create: XOR<ApunteCreateInput, ApunteUncheckedCreateInput>
    /**
     * In case the Apunte was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ApunteUpdateInput, ApunteUncheckedUpdateInput>
  }

  /**
   * Apunte delete
   */
  export type ApunteDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Apunte
     */
    select?: ApunteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Apunte
     */
    omit?: ApunteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApunteInclude<ExtArgs> | null
    /**
     * Filter which Apunte to delete.
     */
    where: ApunteWhereUniqueInput
  }

  /**
   * Apunte deleteMany
   */
  export type ApunteDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Apuntes to delete
     */
    where?: ApunteWhereInput
    /**
     * Limit how many Apuntes to delete.
     */
    limit?: number
  }

  /**
   * Apunte.canvas
   */
  export type Apunte$canvasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Canvas
     */
    select?: CanvasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Canvas
     */
    omit?: CanvasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CanvasInclude<ExtArgs> | null
    where?: CanvasWhereInput
    orderBy?: CanvasOrderByWithRelationInput | CanvasOrderByWithRelationInput[]
    cursor?: CanvasWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CanvasScalarFieldEnum | CanvasScalarFieldEnum[]
  }

  /**
   * Apunte without action
   */
  export type ApunteDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Apunte
     */
    select?: ApunteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Apunte
     */
    omit?: ApunteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApunteInclude<ExtArgs> | null
  }


  /**
   * Model Canvas
   */

  export type AggregateCanvas = {
    _count: CanvasCountAggregateOutputType | null
    _avg: CanvasAvgAggregateOutputType | null
    _sum: CanvasSumAggregateOutputType | null
    _min: CanvasMinAggregateOutputType | null
    _max: CanvasMaxAggregateOutputType | null
  }

  export type CanvasAvgAggregateOutputType = {
    width: number | null
    height: number | null
  }

  export type CanvasSumAggregateOutputType = {
    width: number | null
    height: number | null
  }

  export type CanvasMinAggregateOutputType = {
    id: string | null
    apunte_id: string | null
    width: number | null
    height: number | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type CanvasMaxAggregateOutputType = {
    id: string | null
    apunte_id: string | null
    width: number | null
    height: number | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type CanvasCountAggregateOutputType = {
    id: number
    apunte_id: number
    canvas_json: number
    width: number
    height: number
    created_at: number
    updated_at: number
    _all: number
  }


  export type CanvasAvgAggregateInputType = {
    width?: true
    height?: true
  }

  export type CanvasSumAggregateInputType = {
    width?: true
    height?: true
  }

  export type CanvasMinAggregateInputType = {
    id?: true
    apunte_id?: true
    width?: true
    height?: true
    created_at?: true
    updated_at?: true
  }

  export type CanvasMaxAggregateInputType = {
    id?: true
    apunte_id?: true
    width?: true
    height?: true
    created_at?: true
    updated_at?: true
  }

  export type CanvasCountAggregateInputType = {
    id?: true
    apunte_id?: true
    canvas_json?: true
    width?: true
    height?: true
    created_at?: true
    updated_at?: true
    _all?: true
  }

  export type CanvasAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Canvas to aggregate.
     */
    where?: CanvasWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Canvas to fetch.
     */
    orderBy?: CanvasOrderByWithRelationInput | CanvasOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CanvasWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Canvas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Canvas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Canvas
    **/
    _count?: true | CanvasCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CanvasAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CanvasSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CanvasMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CanvasMaxAggregateInputType
  }

  export type GetCanvasAggregateType<T extends CanvasAggregateArgs> = {
        [P in keyof T & keyof AggregateCanvas]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCanvas[P]>
      : GetScalarType<T[P], AggregateCanvas[P]>
  }




  export type CanvasGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CanvasWhereInput
    orderBy?: CanvasOrderByWithAggregationInput | CanvasOrderByWithAggregationInput[]
    by: CanvasScalarFieldEnum[] | CanvasScalarFieldEnum
    having?: CanvasScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CanvasCountAggregateInputType | true
    _avg?: CanvasAvgAggregateInputType
    _sum?: CanvasSumAggregateInputType
    _min?: CanvasMinAggregateInputType
    _max?: CanvasMaxAggregateInputType
  }

  export type CanvasGroupByOutputType = {
    id: string
    apunte_id: string
    canvas_json: JsonValue
    width: number
    height: number
    created_at: Date
    updated_at: Date
    _count: CanvasCountAggregateOutputType | null
    _avg: CanvasAvgAggregateOutputType | null
    _sum: CanvasSumAggregateOutputType | null
    _min: CanvasMinAggregateOutputType | null
    _max: CanvasMaxAggregateOutputType | null
  }

  type GetCanvasGroupByPayload<T extends CanvasGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CanvasGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CanvasGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CanvasGroupByOutputType[P]>
            : GetScalarType<T[P], CanvasGroupByOutputType[P]>
        }
      >
    >


  export type CanvasSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    apunte_id?: boolean
    canvas_json?: boolean
    width?: boolean
    height?: boolean
    created_at?: boolean
    updated_at?: boolean
    apunte?: boolean | ApunteDefaultArgs<ExtArgs>
    imagenes?: boolean | Canvas$imagenesArgs<ExtArgs>
    _count?: boolean | CanvasCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["canvas"]>

  export type CanvasSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    apunte_id?: boolean
    canvas_json?: boolean
    width?: boolean
    height?: boolean
    created_at?: boolean
    updated_at?: boolean
    apunte?: boolean | ApunteDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["canvas"]>

  export type CanvasSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    apunte_id?: boolean
    canvas_json?: boolean
    width?: boolean
    height?: boolean
    created_at?: boolean
    updated_at?: boolean
    apunte?: boolean | ApunteDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["canvas"]>

  export type CanvasSelectScalar = {
    id?: boolean
    apunte_id?: boolean
    canvas_json?: boolean
    width?: boolean
    height?: boolean
    created_at?: boolean
    updated_at?: boolean
  }

  export type CanvasOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "apunte_id" | "canvas_json" | "width" | "height" | "created_at" | "updated_at", ExtArgs["result"]["canvas"]>
  export type CanvasInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    apunte?: boolean | ApunteDefaultArgs<ExtArgs>
    imagenes?: boolean | Canvas$imagenesArgs<ExtArgs>
    _count?: boolean | CanvasCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type CanvasIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    apunte?: boolean | ApunteDefaultArgs<ExtArgs>
  }
  export type CanvasIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    apunte?: boolean | ApunteDefaultArgs<ExtArgs>
  }

  export type $CanvasPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Canvas"
    objects: {
      apunte: Prisma.$ApuntePayload<ExtArgs>
      imagenes: Prisma.$CanvasImgPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      apunte_id: string
      canvas_json: Prisma.JsonValue
      width: number
      height: number
      created_at: Date
      updated_at: Date
    }, ExtArgs["result"]["canvas"]>
    composites: {}
  }

  type CanvasGetPayload<S extends boolean | null | undefined | CanvasDefaultArgs> = $Result.GetResult<Prisma.$CanvasPayload, S>

  type CanvasCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CanvasFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CanvasCountAggregateInputType | true
    }

  export interface CanvasDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Canvas'], meta: { name: 'Canvas' } }
    /**
     * Find zero or one Canvas that matches the filter.
     * @param {CanvasFindUniqueArgs} args - Arguments to find a Canvas
     * @example
     * // Get one Canvas
     * const canvas = await prisma.canvas.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CanvasFindUniqueArgs>(args: SelectSubset<T, CanvasFindUniqueArgs<ExtArgs>>): Prisma__CanvasClient<$Result.GetResult<Prisma.$CanvasPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Canvas that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CanvasFindUniqueOrThrowArgs} args - Arguments to find a Canvas
     * @example
     * // Get one Canvas
     * const canvas = await prisma.canvas.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CanvasFindUniqueOrThrowArgs>(args: SelectSubset<T, CanvasFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CanvasClient<$Result.GetResult<Prisma.$CanvasPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Canvas that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CanvasFindFirstArgs} args - Arguments to find a Canvas
     * @example
     * // Get one Canvas
     * const canvas = await prisma.canvas.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CanvasFindFirstArgs>(args?: SelectSubset<T, CanvasFindFirstArgs<ExtArgs>>): Prisma__CanvasClient<$Result.GetResult<Prisma.$CanvasPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Canvas that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CanvasFindFirstOrThrowArgs} args - Arguments to find a Canvas
     * @example
     * // Get one Canvas
     * const canvas = await prisma.canvas.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CanvasFindFirstOrThrowArgs>(args?: SelectSubset<T, CanvasFindFirstOrThrowArgs<ExtArgs>>): Prisma__CanvasClient<$Result.GetResult<Prisma.$CanvasPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Canvas that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CanvasFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Canvas
     * const canvas = await prisma.canvas.findMany()
     * 
     * // Get first 10 Canvas
     * const canvas = await prisma.canvas.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const canvasWithIdOnly = await prisma.canvas.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CanvasFindManyArgs>(args?: SelectSubset<T, CanvasFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CanvasPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Canvas.
     * @param {CanvasCreateArgs} args - Arguments to create a Canvas.
     * @example
     * // Create one Canvas
     * const Canvas = await prisma.canvas.create({
     *   data: {
     *     // ... data to create a Canvas
     *   }
     * })
     * 
     */
    create<T extends CanvasCreateArgs>(args: SelectSubset<T, CanvasCreateArgs<ExtArgs>>): Prisma__CanvasClient<$Result.GetResult<Prisma.$CanvasPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Canvas.
     * @param {CanvasCreateManyArgs} args - Arguments to create many Canvas.
     * @example
     * // Create many Canvas
     * const canvas = await prisma.canvas.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CanvasCreateManyArgs>(args?: SelectSubset<T, CanvasCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Canvas and returns the data saved in the database.
     * @param {CanvasCreateManyAndReturnArgs} args - Arguments to create many Canvas.
     * @example
     * // Create many Canvas
     * const canvas = await prisma.canvas.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Canvas and only return the `id`
     * const canvasWithIdOnly = await prisma.canvas.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CanvasCreateManyAndReturnArgs>(args?: SelectSubset<T, CanvasCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CanvasPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Canvas.
     * @param {CanvasDeleteArgs} args - Arguments to delete one Canvas.
     * @example
     * // Delete one Canvas
     * const Canvas = await prisma.canvas.delete({
     *   where: {
     *     // ... filter to delete one Canvas
     *   }
     * })
     * 
     */
    delete<T extends CanvasDeleteArgs>(args: SelectSubset<T, CanvasDeleteArgs<ExtArgs>>): Prisma__CanvasClient<$Result.GetResult<Prisma.$CanvasPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Canvas.
     * @param {CanvasUpdateArgs} args - Arguments to update one Canvas.
     * @example
     * // Update one Canvas
     * const canvas = await prisma.canvas.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CanvasUpdateArgs>(args: SelectSubset<T, CanvasUpdateArgs<ExtArgs>>): Prisma__CanvasClient<$Result.GetResult<Prisma.$CanvasPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Canvas.
     * @param {CanvasDeleteManyArgs} args - Arguments to filter Canvas to delete.
     * @example
     * // Delete a few Canvas
     * const { count } = await prisma.canvas.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CanvasDeleteManyArgs>(args?: SelectSubset<T, CanvasDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Canvas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CanvasUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Canvas
     * const canvas = await prisma.canvas.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CanvasUpdateManyArgs>(args: SelectSubset<T, CanvasUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Canvas and returns the data updated in the database.
     * @param {CanvasUpdateManyAndReturnArgs} args - Arguments to update many Canvas.
     * @example
     * // Update many Canvas
     * const canvas = await prisma.canvas.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Canvas and only return the `id`
     * const canvasWithIdOnly = await prisma.canvas.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CanvasUpdateManyAndReturnArgs>(args: SelectSubset<T, CanvasUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CanvasPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Canvas.
     * @param {CanvasUpsertArgs} args - Arguments to update or create a Canvas.
     * @example
     * // Update or create a Canvas
     * const canvas = await prisma.canvas.upsert({
     *   create: {
     *     // ... data to create a Canvas
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Canvas we want to update
     *   }
     * })
     */
    upsert<T extends CanvasUpsertArgs>(args: SelectSubset<T, CanvasUpsertArgs<ExtArgs>>): Prisma__CanvasClient<$Result.GetResult<Prisma.$CanvasPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Canvas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CanvasCountArgs} args - Arguments to filter Canvas to count.
     * @example
     * // Count the number of Canvas
     * const count = await prisma.canvas.count({
     *   where: {
     *     // ... the filter for the Canvas we want to count
     *   }
     * })
    **/
    count<T extends CanvasCountArgs>(
      args?: Subset<T, CanvasCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CanvasCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Canvas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CanvasAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CanvasAggregateArgs>(args: Subset<T, CanvasAggregateArgs>): Prisma.PrismaPromise<GetCanvasAggregateType<T>>

    /**
     * Group by Canvas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CanvasGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CanvasGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CanvasGroupByArgs['orderBy'] }
        : { orderBy?: CanvasGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CanvasGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCanvasGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Canvas model
   */
  readonly fields: CanvasFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Canvas.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CanvasClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    apunte<T extends ApunteDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ApunteDefaultArgs<ExtArgs>>): Prisma__ApunteClient<$Result.GetResult<Prisma.$ApuntePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    imagenes<T extends Canvas$imagenesArgs<ExtArgs> = {}>(args?: Subset<T, Canvas$imagenesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CanvasImgPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Canvas model
   */
  interface CanvasFieldRefs {
    readonly id: FieldRef<"Canvas", 'String'>
    readonly apunte_id: FieldRef<"Canvas", 'String'>
    readonly canvas_json: FieldRef<"Canvas", 'Json'>
    readonly width: FieldRef<"Canvas", 'Int'>
    readonly height: FieldRef<"Canvas", 'Int'>
    readonly created_at: FieldRef<"Canvas", 'DateTime'>
    readonly updated_at: FieldRef<"Canvas", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Canvas findUnique
   */
  export type CanvasFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Canvas
     */
    select?: CanvasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Canvas
     */
    omit?: CanvasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CanvasInclude<ExtArgs> | null
    /**
     * Filter, which Canvas to fetch.
     */
    where: CanvasWhereUniqueInput
  }

  /**
   * Canvas findUniqueOrThrow
   */
  export type CanvasFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Canvas
     */
    select?: CanvasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Canvas
     */
    omit?: CanvasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CanvasInclude<ExtArgs> | null
    /**
     * Filter, which Canvas to fetch.
     */
    where: CanvasWhereUniqueInput
  }

  /**
   * Canvas findFirst
   */
  export type CanvasFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Canvas
     */
    select?: CanvasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Canvas
     */
    omit?: CanvasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CanvasInclude<ExtArgs> | null
    /**
     * Filter, which Canvas to fetch.
     */
    where?: CanvasWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Canvas to fetch.
     */
    orderBy?: CanvasOrderByWithRelationInput | CanvasOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Canvas.
     */
    cursor?: CanvasWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Canvas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Canvas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Canvas.
     */
    distinct?: CanvasScalarFieldEnum | CanvasScalarFieldEnum[]
  }

  /**
   * Canvas findFirstOrThrow
   */
  export type CanvasFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Canvas
     */
    select?: CanvasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Canvas
     */
    omit?: CanvasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CanvasInclude<ExtArgs> | null
    /**
     * Filter, which Canvas to fetch.
     */
    where?: CanvasWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Canvas to fetch.
     */
    orderBy?: CanvasOrderByWithRelationInput | CanvasOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Canvas.
     */
    cursor?: CanvasWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Canvas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Canvas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Canvas.
     */
    distinct?: CanvasScalarFieldEnum | CanvasScalarFieldEnum[]
  }

  /**
   * Canvas findMany
   */
  export type CanvasFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Canvas
     */
    select?: CanvasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Canvas
     */
    omit?: CanvasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CanvasInclude<ExtArgs> | null
    /**
     * Filter, which Canvas to fetch.
     */
    where?: CanvasWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Canvas to fetch.
     */
    orderBy?: CanvasOrderByWithRelationInput | CanvasOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Canvas.
     */
    cursor?: CanvasWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Canvas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Canvas.
     */
    skip?: number
    distinct?: CanvasScalarFieldEnum | CanvasScalarFieldEnum[]
  }

  /**
   * Canvas create
   */
  export type CanvasCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Canvas
     */
    select?: CanvasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Canvas
     */
    omit?: CanvasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CanvasInclude<ExtArgs> | null
    /**
     * The data needed to create a Canvas.
     */
    data: XOR<CanvasCreateInput, CanvasUncheckedCreateInput>
  }

  /**
   * Canvas createMany
   */
  export type CanvasCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Canvas.
     */
    data: CanvasCreateManyInput | CanvasCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Canvas createManyAndReturn
   */
  export type CanvasCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Canvas
     */
    select?: CanvasSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Canvas
     */
    omit?: CanvasOmit<ExtArgs> | null
    /**
     * The data used to create many Canvas.
     */
    data: CanvasCreateManyInput | CanvasCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CanvasIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Canvas update
   */
  export type CanvasUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Canvas
     */
    select?: CanvasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Canvas
     */
    omit?: CanvasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CanvasInclude<ExtArgs> | null
    /**
     * The data needed to update a Canvas.
     */
    data: XOR<CanvasUpdateInput, CanvasUncheckedUpdateInput>
    /**
     * Choose, which Canvas to update.
     */
    where: CanvasWhereUniqueInput
  }

  /**
   * Canvas updateMany
   */
  export type CanvasUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Canvas.
     */
    data: XOR<CanvasUpdateManyMutationInput, CanvasUncheckedUpdateManyInput>
    /**
     * Filter which Canvas to update
     */
    where?: CanvasWhereInput
    /**
     * Limit how many Canvas to update.
     */
    limit?: number
  }

  /**
   * Canvas updateManyAndReturn
   */
  export type CanvasUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Canvas
     */
    select?: CanvasSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Canvas
     */
    omit?: CanvasOmit<ExtArgs> | null
    /**
     * The data used to update Canvas.
     */
    data: XOR<CanvasUpdateManyMutationInput, CanvasUncheckedUpdateManyInput>
    /**
     * Filter which Canvas to update
     */
    where?: CanvasWhereInput
    /**
     * Limit how many Canvas to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CanvasIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Canvas upsert
   */
  export type CanvasUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Canvas
     */
    select?: CanvasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Canvas
     */
    omit?: CanvasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CanvasInclude<ExtArgs> | null
    /**
     * The filter to search for the Canvas to update in case it exists.
     */
    where: CanvasWhereUniqueInput
    /**
     * In case the Canvas found by the `where` argument doesn't exist, create a new Canvas with this data.
     */
    create: XOR<CanvasCreateInput, CanvasUncheckedCreateInput>
    /**
     * In case the Canvas was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CanvasUpdateInput, CanvasUncheckedUpdateInput>
  }

  /**
   * Canvas delete
   */
  export type CanvasDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Canvas
     */
    select?: CanvasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Canvas
     */
    omit?: CanvasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CanvasInclude<ExtArgs> | null
    /**
     * Filter which Canvas to delete.
     */
    where: CanvasWhereUniqueInput
  }

  /**
   * Canvas deleteMany
   */
  export type CanvasDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Canvas to delete
     */
    where?: CanvasWhereInput
    /**
     * Limit how many Canvas to delete.
     */
    limit?: number
  }

  /**
   * Canvas.imagenes
   */
  export type Canvas$imagenesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CanvasImg
     */
    select?: CanvasImgSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CanvasImg
     */
    omit?: CanvasImgOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CanvasImgInclude<ExtArgs> | null
    where?: CanvasImgWhereInput
    orderBy?: CanvasImgOrderByWithRelationInput | CanvasImgOrderByWithRelationInput[]
    cursor?: CanvasImgWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CanvasImgScalarFieldEnum | CanvasImgScalarFieldEnum[]
  }

  /**
   * Canvas without action
   */
  export type CanvasDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Canvas
     */
    select?: CanvasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Canvas
     */
    omit?: CanvasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CanvasInclude<ExtArgs> | null
  }


  /**
   * Model CanvasImg
   */

  export type AggregateCanvasImg = {
    _count: CanvasImgCountAggregateOutputType | null
    _min: CanvasImgMinAggregateOutputType | null
    _max: CanvasImgMaxAggregateOutputType | null
  }

  export type CanvasImgMinAggregateOutputType = {
    id: string | null
    canvas_id: string | null
    image_url: string | null
    created_at: Date | null
  }

  export type CanvasImgMaxAggregateOutputType = {
    id: string | null
    canvas_id: string | null
    image_url: string | null
    created_at: Date | null
  }

  export type CanvasImgCountAggregateOutputType = {
    id: number
    canvas_id: number
    image_url: number
    created_at: number
    _all: number
  }


  export type CanvasImgMinAggregateInputType = {
    id?: true
    canvas_id?: true
    image_url?: true
    created_at?: true
  }

  export type CanvasImgMaxAggregateInputType = {
    id?: true
    canvas_id?: true
    image_url?: true
    created_at?: true
  }

  export type CanvasImgCountAggregateInputType = {
    id?: true
    canvas_id?: true
    image_url?: true
    created_at?: true
    _all?: true
  }

  export type CanvasImgAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CanvasImg to aggregate.
     */
    where?: CanvasImgWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CanvasImgs to fetch.
     */
    orderBy?: CanvasImgOrderByWithRelationInput | CanvasImgOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CanvasImgWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CanvasImgs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CanvasImgs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CanvasImgs
    **/
    _count?: true | CanvasImgCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CanvasImgMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CanvasImgMaxAggregateInputType
  }

  export type GetCanvasImgAggregateType<T extends CanvasImgAggregateArgs> = {
        [P in keyof T & keyof AggregateCanvasImg]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCanvasImg[P]>
      : GetScalarType<T[P], AggregateCanvasImg[P]>
  }




  export type CanvasImgGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CanvasImgWhereInput
    orderBy?: CanvasImgOrderByWithAggregationInput | CanvasImgOrderByWithAggregationInput[]
    by: CanvasImgScalarFieldEnum[] | CanvasImgScalarFieldEnum
    having?: CanvasImgScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CanvasImgCountAggregateInputType | true
    _min?: CanvasImgMinAggregateInputType
    _max?: CanvasImgMaxAggregateInputType
  }

  export type CanvasImgGroupByOutputType = {
    id: string
    canvas_id: string
    image_url: string
    created_at: Date
    _count: CanvasImgCountAggregateOutputType | null
    _min: CanvasImgMinAggregateOutputType | null
    _max: CanvasImgMaxAggregateOutputType | null
  }

  type GetCanvasImgGroupByPayload<T extends CanvasImgGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CanvasImgGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CanvasImgGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CanvasImgGroupByOutputType[P]>
            : GetScalarType<T[P], CanvasImgGroupByOutputType[P]>
        }
      >
    >


  export type CanvasImgSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    canvas_id?: boolean
    image_url?: boolean
    created_at?: boolean
    canvas?: boolean | CanvasDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["canvasImg"]>

  export type CanvasImgSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    canvas_id?: boolean
    image_url?: boolean
    created_at?: boolean
    canvas?: boolean | CanvasDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["canvasImg"]>

  export type CanvasImgSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    canvas_id?: boolean
    image_url?: boolean
    created_at?: boolean
    canvas?: boolean | CanvasDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["canvasImg"]>

  export type CanvasImgSelectScalar = {
    id?: boolean
    canvas_id?: boolean
    image_url?: boolean
    created_at?: boolean
  }

  export type CanvasImgOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "canvas_id" | "image_url" | "created_at", ExtArgs["result"]["canvasImg"]>
  export type CanvasImgInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    canvas?: boolean | CanvasDefaultArgs<ExtArgs>
  }
  export type CanvasImgIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    canvas?: boolean | CanvasDefaultArgs<ExtArgs>
  }
  export type CanvasImgIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    canvas?: boolean | CanvasDefaultArgs<ExtArgs>
  }

  export type $CanvasImgPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CanvasImg"
    objects: {
      canvas: Prisma.$CanvasPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      canvas_id: string
      image_url: string
      created_at: Date
    }, ExtArgs["result"]["canvasImg"]>
    composites: {}
  }

  type CanvasImgGetPayload<S extends boolean | null | undefined | CanvasImgDefaultArgs> = $Result.GetResult<Prisma.$CanvasImgPayload, S>

  type CanvasImgCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CanvasImgFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CanvasImgCountAggregateInputType | true
    }

  export interface CanvasImgDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CanvasImg'], meta: { name: 'CanvasImg' } }
    /**
     * Find zero or one CanvasImg that matches the filter.
     * @param {CanvasImgFindUniqueArgs} args - Arguments to find a CanvasImg
     * @example
     * // Get one CanvasImg
     * const canvasImg = await prisma.canvasImg.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CanvasImgFindUniqueArgs>(args: SelectSubset<T, CanvasImgFindUniqueArgs<ExtArgs>>): Prisma__CanvasImgClient<$Result.GetResult<Prisma.$CanvasImgPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one CanvasImg that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CanvasImgFindUniqueOrThrowArgs} args - Arguments to find a CanvasImg
     * @example
     * // Get one CanvasImg
     * const canvasImg = await prisma.canvasImg.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CanvasImgFindUniqueOrThrowArgs>(args: SelectSubset<T, CanvasImgFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CanvasImgClient<$Result.GetResult<Prisma.$CanvasImgPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CanvasImg that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CanvasImgFindFirstArgs} args - Arguments to find a CanvasImg
     * @example
     * // Get one CanvasImg
     * const canvasImg = await prisma.canvasImg.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CanvasImgFindFirstArgs>(args?: SelectSubset<T, CanvasImgFindFirstArgs<ExtArgs>>): Prisma__CanvasImgClient<$Result.GetResult<Prisma.$CanvasImgPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CanvasImg that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CanvasImgFindFirstOrThrowArgs} args - Arguments to find a CanvasImg
     * @example
     * // Get one CanvasImg
     * const canvasImg = await prisma.canvasImg.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CanvasImgFindFirstOrThrowArgs>(args?: SelectSubset<T, CanvasImgFindFirstOrThrowArgs<ExtArgs>>): Prisma__CanvasImgClient<$Result.GetResult<Prisma.$CanvasImgPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more CanvasImgs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CanvasImgFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CanvasImgs
     * const canvasImgs = await prisma.canvasImg.findMany()
     * 
     * // Get first 10 CanvasImgs
     * const canvasImgs = await prisma.canvasImg.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const canvasImgWithIdOnly = await prisma.canvasImg.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CanvasImgFindManyArgs>(args?: SelectSubset<T, CanvasImgFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CanvasImgPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a CanvasImg.
     * @param {CanvasImgCreateArgs} args - Arguments to create a CanvasImg.
     * @example
     * // Create one CanvasImg
     * const CanvasImg = await prisma.canvasImg.create({
     *   data: {
     *     // ... data to create a CanvasImg
     *   }
     * })
     * 
     */
    create<T extends CanvasImgCreateArgs>(args: SelectSubset<T, CanvasImgCreateArgs<ExtArgs>>): Prisma__CanvasImgClient<$Result.GetResult<Prisma.$CanvasImgPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many CanvasImgs.
     * @param {CanvasImgCreateManyArgs} args - Arguments to create many CanvasImgs.
     * @example
     * // Create many CanvasImgs
     * const canvasImg = await prisma.canvasImg.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CanvasImgCreateManyArgs>(args?: SelectSubset<T, CanvasImgCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CanvasImgs and returns the data saved in the database.
     * @param {CanvasImgCreateManyAndReturnArgs} args - Arguments to create many CanvasImgs.
     * @example
     * // Create many CanvasImgs
     * const canvasImg = await prisma.canvasImg.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CanvasImgs and only return the `id`
     * const canvasImgWithIdOnly = await prisma.canvasImg.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CanvasImgCreateManyAndReturnArgs>(args?: SelectSubset<T, CanvasImgCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CanvasImgPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a CanvasImg.
     * @param {CanvasImgDeleteArgs} args - Arguments to delete one CanvasImg.
     * @example
     * // Delete one CanvasImg
     * const CanvasImg = await prisma.canvasImg.delete({
     *   where: {
     *     // ... filter to delete one CanvasImg
     *   }
     * })
     * 
     */
    delete<T extends CanvasImgDeleteArgs>(args: SelectSubset<T, CanvasImgDeleteArgs<ExtArgs>>): Prisma__CanvasImgClient<$Result.GetResult<Prisma.$CanvasImgPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one CanvasImg.
     * @param {CanvasImgUpdateArgs} args - Arguments to update one CanvasImg.
     * @example
     * // Update one CanvasImg
     * const canvasImg = await prisma.canvasImg.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CanvasImgUpdateArgs>(args: SelectSubset<T, CanvasImgUpdateArgs<ExtArgs>>): Prisma__CanvasImgClient<$Result.GetResult<Prisma.$CanvasImgPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more CanvasImgs.
     * @param {CanvasImgDeleteManyArgs} args - Arguments to filter CanvasImgs to delete.
     * @example
     * // Delete a few CanvasImgs
     * const { count } = await prisma.canvasImg.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CanvasImgDeleteManyArgs>(args?: SelectSubset<T, CanvasImgDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CanvasImgs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CanvasImgUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CanvasImgs
     * const canvasImg = await prisma.canvasImg.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CanvasImgUpdateManyArgs>(args: SelectSubset<T, CanvasImgUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CanvasImgs and returns the data updated in the database.
     * @param {CanvasImgUpdateManyAndReturnArgs} args - Arguments to update many CanvasImgs.
     * @example
     * // Update many CanvasImgs
     * const canvasImg = await prisma.canvasImg.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more CanvasImgs and only return the `id`
     * const canvasImgWithIdOnly = await prisma.canvasImg.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CanvasImgUpdateManyAndReturnArgs>(args: SelectSubset<T, CanvasImgUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CanvasImgPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one CanvasImg.
     * @param {CanvasImgUpsertArgs} args - Arguments to update or create a CanvasImg.
     * @example
     * // Update or create a CanvasImg
     * const canvasImg = await prisma.canvasImg.upsert({
     *   create: {
     *     // ... data to create a CanvasImg
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CanvasImg we want to update
     *   }
     * })
     */
    upsert<T extends CanvasImgUpsertArgs>(args: SelectSubset<T, CanvasImgUpsertArgs<ExtArgs>>): Prisma__CanvasImgClient<$Result.GetResult<Prisma.$CanvasImgPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of CanvasImgs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CanvasImgCountArgs} args - Arguments to filter CanvasImgs to count.
     * @example
     * // Count the number of CanvasImgs
     * const count = await prisma.canvasImg.count({
     *   where: {
     *     // ... the filter for the CanvasImgs we want to count
     *   }
     * })
    **/
    count<T extends CanvasImgCountArgs>(
      args?: Subset<T, CanvasImgCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CanvasImgCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CanvasImg.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CanvasImgAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CanvasImgAggregateArgs>(args: Subset<T, CanvasImgAggregateArgs>): Prisma.PrismaPromise<GetCanvasImgAggregateType<T>>

    /**
     * Group by CanvasImg.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CanvasImgGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CanvasImgGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CanvasImgGroupByArgs['orderBy'] }
        : { orderBy?: CanvasImgGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CanvasImgGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCanvasImgGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CanvasImg model
   */
  readonly fields: CanvasImgFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CanvasImg.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CanvasImgClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    canvas<T extends CanvasDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CanvasDefaultArgs<ExtArgs>>): Prisma__CanvasClient<$Result.GetResult<Prisma.$CanvasPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the CanvasImg model
   */
  interface CanvasImgFieldRefs {
    readonly id: FieldRef<"CanvasImg", 'String'>
    readonly canvas_id: FieldRef<"CanvasImg", 'String'>
    readonly image_url: FieldRef<"CanvasImg", 'String'>
    readonly created_at: FieldRef<"CanvasImg", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * CanvasImg findUnique
   */
  export type CanvasImgFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CanvasImg
     */
    select?: CanvasImgSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CanvasImg
     */
    omit?: CanvasImgOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CanvasImgInclude<ExtArgs> | null
    /**
     * Filter, which CanvasImg to fetch.
     */
    where: CanvasImgWhereUniqueInput
  }

  /**
   * CanvasImg findUniqueOrThrow
   */
  export type CanvasImgFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CanvasImg
     */
    select?: CanvasImgSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CanvasImg
     */
    omit?: CanvasImgOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CanvasImgInclude<ExtArgs> | null
    /**
     * Filter, which CanvasImg to fetch.
     */
    where: CanvasImgWhereUniqueInput
  }

  /**
   * CanvasImg findFirst
   */
  export type CanvasImgFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CanvasImg
     */
    select?: CanvasImgSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CanvasImg
     */
    omit?: CanvasImgOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CanvasImgInclude<ExtArgs> | null
    /**
     * Filter, which CanvasImg to fetch.
     */
    where?: CanvasImgWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CanvasImgs to fetch.
     */
    orderBy?: CanvasImgOrderByWithRelationInput | CanvasImgOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CanvasImgs.
     */
    cursor?: CanvasImgWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CanvasImgs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CanvasImgs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CanvasImgs.
     */
    distinct?: CanvasImgScalarFieldEnum | CanvasImgScalarFieldEnum[]
  }

  /**
   * CanvasImg findFirstOrThrow
   */
  export type CanvasImgFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CanvasImg
     */
    select?: CanvasImgSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CanvasImg
     */
    omit?: CanvasImgOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CanvasImgInclude<ExtArgs> | null
    /**
     * Filter, which CanvasImg to fetch.
     */
    where?: CanvasImgWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CanvasImgs to fetch.
     */
    orderBy?: CanvasImgOrderByWithRelationInput | CanvasImgOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CanvasImgs.
     */
    cursor?: CanvasImgWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CanvasImgs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CanvasImgs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CanvasImgs.
     */
    distinct?: CanvasImgScalarFieldEnum | CanvasImgScalarFieldEnum[]
  }

  /**
   * CanvasImg findMany
   */
  export type CanvasImgFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CanvasImg
     */
    select?: CanvasImgSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CanvasImg
     */
    omit?: CanvasImgOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CanvasImgInclude<ExtArgs> | null
    /**
     * Filter, which CanvasImgs to fetch.
     */
    where?: CanvasImgWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CanvasImgs to fetch.
     */
    orderBy?: CanvasImgOrderByWithRelationInput | CanvasImgOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CanvasImgs.
     */
    cursor?: CanvasImgWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CanvasImgs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CanvasImgs.
     */
    skip?: number
    distinct?: CanvasImgScalarFieldEnum | CanvasImgScalarFieldEnum[]
  }

  /**
   * CanvasImg create
   */
  export type CanvasImgCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CanvasImg
     */
    select?: CanvasImgSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CanvasImg
     */
    omit?: CanvasImgOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CanvasImgInclude<ExtArgs> | null
    /**
     * The data needed to create a CanvasImg.
     */
    data: XOR<CanvasImgCreateInput, CanvasImgUncheckedCreateInput>
  }

  /**
   * CanvasImg createMany
   */
  export type CanvasImgCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CanvasImgs.
     */
    data: CanvasImgCreateManyInput | CanvasImgCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CanvasImg createManyAndReturn
   */
  export type CanvasImgCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CanvasImg
     */
    select?: CanvasImgSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CanvasImg
     */
    omit?: CanvasImgOmit<ExtArgs> | null
    /**
     * The data used to create many CanvasImgs.
     */
    data: CanvasImgCreateManyInput | CanvasImgCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CanvasImgIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * CanvasImg update
   */
  export type CanvasImgUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CanvasImg
     */
    select?: CanvasImgSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CanvasImg
     */
    omit?: CanvasImgOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CanvasImgInclude<ExtArgs> | null
    /**
     * The data needed to update a CanvasImg.
     */
    data: XOR<CanvasImgUpdateInput, CanvasImgUncheckedUpdateInput>
    /**
     * Choose, which CanvasImg to update.
     */
    where: CanvasImgWhereUniqueInput
  }

  /**
   * CanvasImg updateMany
   */
  export type CanvasImgUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CanvasImgs.
     */
    data: XOR<CanvasImgUpdateManyMutationInput, CanvasImgUncheckedUpdateManyInput>
    /**
     * Filter which CanvasImgs to update
     */
    where?: CanvasImgWhereInput
    /**
     * Limit how many CanvasImgs to update.
     */
    limit?: number
  }

  /**
   * CanvasImg updateManyAndReturn
   */
  export type CanvasImgUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CanvasImg
     */
    select?: CanvasImgSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CanvasImg
     */
    omit?: CanvasImgOmit<ExtArgs> | null
    /**
     * The data used to update CanvasImgs.
     */
    data: XOR<CanvasImgUpdateManyMutationInput, CanvasImgUncheckedUpdateManyInput>
    /**
     * Filter which CanvasImgs to update
     */
    where?: CanvasImgWhereInput
    /**
     * Limit how many CanvasImgs to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CanvasImgIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * CanvasImg upsert
   */
  export type CanvasImgUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CanvasImg
     */
    select?: CanvasImgSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CanvasImg
     */
    omit?: CanvasImgOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CanvasImgInclude<ExtArgs> | null
    /**
     * The filter to search for the CanvasImg to update in case it exists.
     */
    where: CanvasImgWhereUniqueInput
    /**
     * In case the CanvasImg found by the `where` argument doesn't exist, create a new CanvasImg with this data.
     */
    create: XOR<CanvasImgCreateInput, CanvasImgUncheckedCreateInput>
    /**
     * In case the CanvasImg was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CanvasImgUpdateInput, CanvasImgUncheckedUpdateInput>
  }

  /**
   * CanvasImg delete
   */
  export type CanvasImgDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CanvasImg
     */
    select?: CanvasImgSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CanvasImg
     */
    omit?: CanvasImgOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CanvasImgInclude<ExtArgs> | null
    /**
     * Filter which CanvasImg to delete.
     */
    where: CanvasImgWhereUniqueInput
  }

  /**
   * CanvasImg deleteMany
   */
  export type CanvasImgDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CanvasImgs to delete
     */
    where?: CanvasImgWhereInput
    /**
     * Limit how many CanvasImgs to delete.
     */
    limit?: number
  }

  /**
   * CanvasImg without action
   */
  export type CanvasImgDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CanvasImg
     */
    select?: CanvasImgSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CanvasImg
     */
    omit?: CanvasImgOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CanvasImgInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UsuarioScalarFieldEnum: {
    id: 'id',
    email: 'email',
    created_at: 'created_at'
  };

  export type UsuarioScalarFieldEnum = (typeof UsuarioScalarFieldEnum)[keyof typeof UsuarioScalarFieldEnum]


  export const AudioScalarFieldEnum: {
    id: 'id',
    usuario_id: 'usuario_id',
    titulo: 'titulo',
    duracion: 'duracion',
    audio_url: 'audio_url',
    creado: 'creado'
  };

  export type AudioScalarFieldEnum = (typeof AudioScalarFieldEnum)[keyof typeof AudioScalarFieldEnum]


  export const ApunteScalarFieldEnum: {
    id: 'id',
    audio_id: 'audio_id',
    timestamp_seconds: 'timestamp_seconds',
    titulo: 'titulo',
    contenido: 'contenido',
    created_at: 'created_at',
    updated_at: 'updated_at'
  };

  export type ApunteScalarFieldEnum = (typeof ApunteScalarFieldEnum)[keyof typeof ApunteScalarFieldEnum]


  export const CanvasScalarFieldEnum: {
    id: 'id',
    apunte_id: 'apunte_id',
    canvas_json: 'canvas_json',
    width: 'width',
    height: 'height',
    created_at: 'created_at',
    updated_at: 'updated_at'
  };

  export type CanvasScalarFieldEnum = (typeof CanvasScalarFieldEnum)[keyof typeof CanvasScalarFieldEnum]


  export const CanvasImgScalarFieldEnum: {
    id: 'id',
    canvas_id: 'canvas_id',
    image_url: 'image_url',
    created_at: 'created_at'
  };

  export type CanvasImgScalarFieldEnum = (typeof CanvasImgScalarFieldEnum)[keyof typeof CanvasImgScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const JsonNullValueInput: {
    JsonNull: typeof JsonNull
  };

  export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type UsuarioWhereInput = {
    AND?: UsuarioWhereInput | UsuarioWhereInput[]
    OR?: UsuarioWhereInput[]
    NOT?: UsuarioWhereInput | UsuarioWhereInput[]
    id?: IntFilter<"Usuario"> | number
    email?: StringFilter<"Usuario"> | string
    created_at?: DateTimeFilter<"Usuario"> | Date | string
    audios?: AudioListRelationFilter
  }

  export type UsuarioOrderByWithRelationInput = {
    id?: SortOrder
    email?: SortOrder
    created_at?: SortOrder
    audios?: AudioOrderByRelationAggregateInput
  }

  export type UsuarioWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    email?: string
    AND?: UsuarioWhereInput | UsuarioWhereInput[]
    OR?: UsuarioWhereInput[]
    NOT?: UsuarioWhereInput | UsuarioWhereInput[]
    created_at?: DateTimeFilter<"Usuario"> | Date | string
    audios?: AudioListRelationFilter
  }, "id" | "email">

  export type UsuarioOrderByWithAggregationInput = {
    id?: SortOrder
    email?: SortOrder
    created_at?: SortOrder
    _count?: UsuarioCountOrderByAggregateInput
    _avg?: UsuarioAvgOrderByAggregateInput
    _max?: UsuarioMaxOrderByAggregateInput
    _min?: UsuarioMinOrderByAggregateInput
    _sum?: UsuarioSumOrderByAggregateInput
  }

  export type UsuarioScalarWhereWithAggregatesInput = {
    AND?: UsuarioScalarWhereWithAggregatesInput | UsuarioScalarWhereWithAggregatesInput[]
    OR?: UsuarioScalarWhereWithAggregatesInput[]
    NOT?: UsuarioScalarWhereWithAggregatesInput | UsuarioScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Usuario"> | number
    email?: StringWithAggregatesFilter<"Usuario"> | string
    created_at?: DateTimeWithAggregatesFilter<"Usuario"> | Date | string
  }

  export type AudioWhereInput = {
    AND?: AudioWhereInput | AudioWhereInput[]
    OR?: AudioWhereInput[]
    NOT?: AudioWhereInput | AudioWhereInput[]
    id?: StringFilter<"Audio"> | string
    usuario_id?: IntFilter<"Audio"> | number
    titulo?: StringNullableFilter<"Audio"> | string | null
    duracion?: IntFilter<"Audio"> | number
    audio_url?: StringFilter<"Audio"> | string
    creado?: DateTimeFilter<"Audio"> | Date | string
    usuario?: XOR<UsuarioScalarRelationFilter, UsuarioWhereInput>
    apuntes?: ApunteListRelationFilter
  }

  export type AudioOrderByWithRelationInput = {
    id?: SortOrder
    usuario_id?: SortOrder
    titulo?: SortOrderInput | SortOrder
    duracion?: SortOrder
    audio_url?: SortOrder
    creado?: SortOrder
    usuario?: UsuarioOrderByWithRelationInput
    apuntes?: ApunteOrderByRelationAggregateInput
  }

  export type AudioWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: AudioWhereInput | AudioWhereInput[]
    OR?: AudioWhereInput[]
    NOT?: AudioWhereInput | AudioWhereInput[]
    usuario_id?: IntFilter<"Audio"> | number
    titulo?: StringNullableFilter<"Audio"> | string | null
    duracion?: IntFilter<"Audio"> | number
    audio_url?: StringFilter<"Audio"> | string
    creado?: DateTimeFilter<"Audio"> | Date | string
    usuario?: XOR<UsuarioScalarRelationFilter, UsuarioWhereInput>
    apuntes?: ApunteListRelationFilter
  }, "id">

  export type AudioOrderByWithAggregationInput = {
    id?: SortOrder
    usuario_id?: SortOrder
    titulo?: SortOrderInput | SortOrder
    duracion?: SortOrder
    audio_url?: SortOrder
    creado?: SortOrder
    _count?: AudioCountOrderByAggregateInput
    _avg?: AudioAvgOrderByAggregateInput
    _max?: AudioMaxOrderByAggregateInput
    _min?: AudioMinOrderByAggregateInput
    _sum?: AudioSumOrderByAggregateInput
  }

  export type AudioScalarWhereWithAggregatesInput = {
    AND?: AudioScalarWhereWithAggregatesInput | AudioScalarWhereWithAggregatesInput[]
    OR?: AudioScalarWhereWithAggregatesInput[]
    NOT?: AudioScalarWhereWithAggregatesInput | AudioScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Audio"> | string
    usuario_id?: IntWithAggregatesFilter<"Audio"> | number
    titulo?: StringNullableWithAggregatesFilter<"Audio"> | string | null
    duracion?: IntWithAggregatesFilter<"Audio"> | number
    audio_url?: StringWithAggregatesFilter<"Audio"> | string
    creado?: DateTimeWithAggregatesFilter<"Audio"> | Date | string
  }

  export type ApunteWhereInput = {
    AND?: ApunteWhereInput | ApunteWhereInput[]
    OR?: ApunteWhereInput[]
    NOT?: ApunteWhereInput | ApunteWhereInput[]
    id?: StringFilter<"Apunte"> | string
    audio_id?: StringFilter<"Apunte"> | string
    timestamp_seconds?: IntFilter<"Apunte"> | number
    titulo?: StringNullableFilter<"Apunte"> | string | null
    contenido?: StringNullableFilter<"Apunte"> | string | null
    created_at?: DateTimeFilter<"Apunte"> | Date | string
    updated_at?: DateTimeFilter<"Apunte"> | Date | string
    audio?: XOR<AudioScalarRelationFilter, AudioWhereInput>
    canvas?: CanvasListRelationFilter
  }

  export type ApunteOrderByWithRelationInput = {
    id?: SortOrder
    audio_id?: SortOrder
    timestamp_seconds?: SortOrder
    titulo?: SortOrderInput | SortOrder
    contenido?: SortOrderInput | SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    audio?: AudioOrderByWithRelationInput
    canvas?: CanvasOrderByRelationAggregateInput
  }

  export type ApunteWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ApunteWhereInput | ApunteWhereInput[]
    OR?: ApunteWhereInput[]
    NOT?: ApunteWhereInput | ApunteWhereInput[]
    audio_id?: StringFilter<"Apunte"> | string
    timestamp_seconds?: IntFilter<"Apunte"> | number
    titulo?: StringNullableFilter<"Apunte"> | string | null
    contenido?: StringNullableFilter<"Apunte"> | string | null
    created_at?: DateTimeFilter<"Apunte"> | Date | string
    updated_at?: DateTimeFilter<"Apunte"> | Date | string
    audio?: XOR<AudioScalarRelationFilter, AudioWhereInput>
    canvas?: CanvasListRelationFilter
  }, "id">

  export type ApunteOrderByWithAggregationInput = {
    id?: SortOrder
    audio_id?: SortOrder
    timestamp_seconds?: SortOrder
    titulo?: SortOrderInput | SortOrder
    contenido?: SortOrderInput | SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    _count?: ApunteCountOrderByAggregateInput
    _avg?: ApunteAvgOrderByAggregateInput
    _max?: ApunteMaxOrderByAggregateInput
    _min?: ApunteMinOrderByAggregateInput
    _sum?: ApunteSumOrderByAggregateInput
  }

  export type ApunteScalarWhereWithAggregatesInput = {
    AND?: ApunteScalarWhereWithAggregatesInput | ApunteScalarWhereWithAggregatesInput[]
    OR?: ApunteScalarWhereWithAggregatesInput[]
    NOT?: ApunteScalarWhereWithAggregatesInput | ApunteScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Apunte"> | string
    audio_id?: StringWithAggregatesFilter<"Apunte"> | string
    timestamp_seconds?: IntWithAggregatesFilter<"Apunte"> | number
    titulo?: StringNullableWithAggregatesFilter<"Apunte"> | string | null
    contenido?: StringNullableWithAggregatesFilter<"Apunte"> | string | null
    created_at?: DateTimeWithAggregatesFilter<"Apunte"> | Date | string
    updated_at?: DateTimeWithAggregatesFilter<"Apunte"> | Date | string
  }

  export type CanvasWhereInput = {
    AND?: CanvasWhereInput | CanvasWhereInput[]
    OR?: CanvasWhereInput[]
    NOT?: CanvasWhereInput | CanvasWhereInput[]
    id?: StringFilter<"Canvas"> | string
    apunte_id?: StringFilter<"Canvas"> | string
    canvas_json?: JsonFilter<"Canvas">
    width?: IntFilter<"Canvas"> | number
    height?: IntFilter<"Canvas"> | number
    created_at?: DateTimeFilter<"Canvas"> | Date | string
    updated_at?: DateTimeFilter<"Canvas"> | Date | string
    apunte?: XOR<ApunteScalarRelationFilter, ApunteWhereInput>
    imagenes?: CanvasImgListRelationFilter
  }

  export type CanvasOrderByWithRelationInput = {
    id?: SortOrder
    apunte_id?: SortOrder
    canvas_json?: SortOrder
    width?: SortOrder
    height?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    apunte?: ApunteOrderByWithRelationInput
    imagenes?: CanvasImgOrderByRelationAggregateInput
  }

  export type CanvasWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: CanvasWhereInput | CanvasWhereInput[]
    OR?: CanvasWhereInput[]
    NOT?: CanvasWhereInput | CanvasWhereInput[]
    apunte_id?: StringFilter<"Canvas"> | string
    canvas_json?: JsonFilter<"Canvas">
    width?: IntFilter<"Canvas"> | number
    height?: IntFilter<"Canvas"> | number
    created_at?: DateTimeFilter<"Canvas"> | Date | string
    updated_at?: DateTimeFilter<"Canvas"> | Date | string
    apunte?: XOR<ApunteScalarRelationFilter, ApunteWhereInput>
    imagenes?: CanvasImgListRelationFilter
  }, "id">

  export type CanvasOrderByWithAggregationInput = {
    id?: SortOrder
    apunte_id?: SortOrder
    canvas_json?: SortOrder
    width?: SortOrder
    height?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    _count?: CanvasCountOrderByAggregateInput
    _avg?: CanvasAvgOrderByAggregateInput
    _max?: CanvasMaxOrderByAggregateInput
    _min?: CanvasMinOrderByAggregateInput
    _sum?: CanvasSumOrderByAggregateInput
  }

  export type CanvasScalarWhereWithAggregatesInput = {
    AND?: CanvasScalarWhereWithAggregatesInput | CanvasScalarWhereWithAggregatesInput[]
    OR?: CanvasScalarWhereWithAggregatesInput[]
    NOT?: CanvasScalarWhereWithAggregatesInput | CanvasScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Canvas"> | string
    apunte_id?: StringWithAggregatesFilter<"Canvas"> | string
    canvas_json?: JsonWithAggregatesFilter<"Canvas">
    width?: IntWithAggregatesFilter<"Canvas"> | number
    height?: IntWithAggregatesFilter<"Canvas"> | number
    created_at?: DateTimeWithAggregatesFilter<"Canvas"> | Date | string
    updated_at?: DateTimeWithAggregatesFilter<"Canvas"> | Date | string
  }

  export type CanvasImgWhereInput = {
    AND?: CanvasImgWhereInput | CanvasImgWhereInput[]
    OR?: CanvasImgWhereInput[]
    NOT?: CanvasImgWhereInput | CanvasImgWhereInput[]
    id?: StringFilter<"CanvasImg"> | string
    canvas_id?: StringFilter<"CanvasImg"> | string
    image_url?: StringFilter<"CanvasImg"> | string
    created_at?: DateTimeFilter<"CanvasImg"> | Date | string
    canvas?: XOR<CanvasScalarRelationFilter, CanvasWhereInput>
  }

  export type CanvasImgOrderByWithRelationInput = {
    id?: SortOrder
    canvas_id?: SortOrder
    image_url?: SortOrder
    created_at?: SortOrder
    canvas?: CanvasOrderByWithRelationInput
  }

  export type CanvasImgWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: CanvasImgWhereInput | CanvasImgWhereInput[]
    OR?: CanvasImgWhereInput[]
    NOT?: CanvasImgWhereInput | CanvasImgWhereInput[]
    canvas_id?: StringFilter<"CanvasImg"> | string
    image_url?: StringFilter<"CanvasImg"> | string
    created_at?: DateTimeFilter<"CanvasImg"> | Date | string
    canvas?: XOR<CanvasScalarRelationFilter, CanvasWhereInput>
  }, "id">

  export type CanvasImgOrderByWithAggregationInput = {
    id?: SortOrder
    canvas_id?: SortOrder
    image_url?: SortOrder
    created_at?: SortOrder
    _count?: CanvasImgCountOrderByAggregateInput
    _max?: CanvasImgMaxOrderByAggregateInput
    _min?: CanvasImgMinOrderByAggregateInput
  }

  export type CanvasImgScalarWhereWithAggregatesInput = {
    AND?: CanvasImgScalarWhereWithAggregatesInput | CanvasImgScalarWhereWithAggregatesInput[]
    OR?: CanvasImgScalarWhereWithAggregatesInput[]
    NOT?: CanvasImgScalarWhereWithAggregatesInput | CanvasImgScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"CanvasImg"> | string
    canvas_id?: StringWithAggregatesFilter<"CanvasImg"> | string
    image_url?: StringWithAggregatesFilter<"CanvasImg"> | string
    created_at?: DateTimeWithAggregatesFilter<"CanvasImg"> | Date | string
  }

  export type UsuarioCreateInput = {
    email: string
    created_at?: Date | string
    audios?: AudioCreateNestedManyWithoutUsuarioInput
  }

  export type UsuarioUncheckedCreateInput = {
    id?: number
    email: string
    created_at?: Date | string
    audios?: AudioUncheckedCreateNestedManyWithoutUsuarioInput
  }

  export type UsuarioUpdateInput = {
    email?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    audios?: AudioUpdateManyWithoutUsuarioNestedInput
  }

  export type UsuarioUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    email?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    audios?: AudioUncheckedUpdateManyWithoutUsuarioNestedInput
  }

  export type UsuarioCreateManyInput = {
    id?: number
    email: string
    created_at?: Date | string
  }

  export type UsuarioUpdateManyMutationInput = {
    email?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UsuarioUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    email?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AudioCreateInput = {
    id?: string
    titulo?: string | null
    duracion: number
    audio_url: string
    creado?: Date | string
    usuario: UsuarioCreateNestedOneWithoutAudiosInput
    apuntes?: ApunteCreateNestedManyWithoutAudioInput
  }

  export type AudioUncheckedCreateInput = {
    id?: string
    usuario_id: number
    titulo?: string | null
    duracion: number
    audio_url: string
    creado?: Date | string
    apuntes?: ApunteUncheckedCreateNestedManyWithoutAudioInput
  }

  export type AudioUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    titulo?: NullableStringFieldUpdateOperationsInput | string | null
    duracion?: IntFieldUpdateOperationsInput | number
    audio_url?: StringFieldUpdateOperationsInput | string
    creado?: DateTimeFieldUpdateOperationsInput | Date | string
    usuario?: UsuarioUpdateOneRequiredWithoutAudiosNestedInput
    apuntes?: ApunteUpdateManyWithoutAudioNestedInput
  }

  export type AudioUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    usuario_id?: IntFieldUpdateOperationsInput | number
    titulo?: NullableStringFieldUpdateOperationsInput | string | null
    duracion?: IntFieldUpdateOperationsInput | number
    audio_url?: StringFieldUpdateOperationsInput | string
    creado?: DateTimeFieldUpdateOperationsInput | Date | string
    apuntes?: ApunteUncheckedUpdateManyWithoutAudioNestedInput
  }

  export type AudioCreateManyInput = {
    id?: string
    usuario_id: number
    titulo?: string | null
    duracion: number
    audio_url: string
    creado?: Date | string
  }

  export type AudioUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    titulo?: NullableStringFieldUpdateOperationsInput | string | null
    duracion?: IntFieldUpdateOperationsInput | number
    audio_url?: StringFieldUpdateOperationsInput | string
    creado?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AudioUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    usuario_id?: IntFieldUpdateOperationsInput | number
    titulo?: NullableStringFieldUpdateOperationsInput | string | null
    duracion?: IntFieldUpdateOperationsInput | number
    audio_url?: StringFieldUpdateOperationsInput | string
    creado?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ApunteCreateInput = {
    id?: string
    timestamp_seconds: number
    titulo?: string | null
    contenido?: string | null
    created_at?: Date | string
    updated_at?: Date | string
    audio: AudioCreateNestedOneWithoutApuntesInput
    canvas?: CanvasCreateNestedManyWithoutApunteInput
  }

  export type ApunteUncheckedCreateInput = {
    id?: string
    audio_id: string
    timestamp_seconds: number
    titulo?: string | null
    contenido?: string | null
    created_at?: Date | string
    updated_at?: Date | string
    canvas?: CanvasUncheckedCreateNestedManyWithoutApunteInput
  }

  export type ApunteUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp_seconds?: IntFieldUpdateOperationsInput | number
    titulo?: NullableStringFieldUpdateOperationsInput | string | null
    contenido?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    audio?: AudioUpdateOneRequiredWithoutApuntesNestedInput
    canvas?: CanvasUpdateManyWithoutApunteNestedInput
  }

  export type ApunteUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    audio_id?: StringFieldUpdateOperationsInput | string
    timestamp_seconds?: IntFieldUpdateOperationsInput | number
    titulo?: NullableStringFieldUpdateOperationsInput | string | null
    contenido?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    canvas?: CanvasUncheckedUpdateManyWithoutApunteNestedInput
  }

  export type ApunteCreateManyInput = {
    id?: string
    audio_id: string
    timestamp_seconds: number
    titulo?: string | null
    contenido?: string | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type ApunteUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp_seconds?: IntFieldUpdateOperationsInput | number
    titulo?: NullableStringFieldUpdateOperationsInput | string | null
    contenido?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ApunteUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    audio_id?: StringFieldUpdateOperationsInput | string
    timestamp_seconds?: IntFieldUpdateOperationsInput | number
    titulo?: NullableStringFieldUpdateOperationsInput | string | null
    contenido?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CanvasCreateInput = {
    id?: string
    canvas_json: JsonNullValueInput | InputJsonValue
    width: number
    height: number
    created_at?: Date | string
    updated_at?: Date | string
    apunte: ApunteCreateNestedOneWithoutCanvasInput
    imagenes?: CanvasImgCreateNestedManyWithoutCanvasInput
  }

  export type CanvasUncheckedCreateInput = {
    id?: string
    apunte_id: string
    canvas_json: JsonNullValueInput | InputJsonValue
    width: number
    height: number
    created_at?: Date | string
    updated_at?: Date | string
    imagenes?: CanvasImgUncheckedCreateNestedManyWithoutCanvasInput
  }

  export type CanvasUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    canvas_json?: JsonNullValueInput | InputJsonValue
    width?: IntFieldUpdateOperationsInput | number
    height?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    apunte?: ApunteUpdateOneRequiredWithoutCanvasNestedInput
    imagenes?: CanvasImgUpdateManyWithoutCanvasNestedInput
  }

  export type CanvasUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    apunte_id?: StringFieldUpdateOperationsInput | string
    canvas_json?: JsonNullValueInput | InputJsonValue
    width?: IntFieldUpdateOperationsInput | number
    height?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    imagenes?: CanvasImgUncheckedUpdateManyWithoutCanvasNestedInput
  }

  export type CanvasCreateManyInput = {
    id?: string
    apunte_id: string
    canvas_json: JsonNullValueInput | InputJsonValue
    width: number
    height: number
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type CanvasUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    canvas_json?: JsonNullValueInput | InputJsonValue
    width?: IntFieldUpdateOperationsInput | number
    height?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CanvasUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    apunte_id?: StringFieldUpdateOperationsInput | string
    canvas_json?: JsonNullValueInput | InputJsonValue
    width?: IntFieldUpdateOperationsInput | number
    height?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CanvasImgCreateInput = {
    id?: string
    image_url: string
    created_at?: Date | string
    canvas: CanvasCreateNestedOneWithoutImagenesInput
  }

  export type CanvasImgUncheckedCreateInput = {
    id?: string
    canvas_id: string
    image_url: string
    created_at?: Date | string
  }

  export type CanvasImgUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    image_url?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    canvas?: CanvasUpdateOneRequiredWithoutImagenesNestedInput
  }

  export type CanvasImgUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    canvas_id?: StringFieldUpdateOperationsInput | string
    image_url?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CanvasImgCreateManyInput = {
    id?: string
    canvas_id: string
    image_url: string
    created_at?: Date | string
  }

  export type CanvasImgUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    image_url?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CanvasImgUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    canvas_id?: StringFieldUpdateOperationsInput | string
    image_url?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type AudioListRelationFilter = {
    every?: AudioWhereInput
    some?: AudioWhereInput
    none?: AudioWhereInput
  }

  export type AudioOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UsuarioCountOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    created_at?: SortOrder
  }

  export type UsuarioAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type UsuarioMaxOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    created_at?: SortOrder
  }

  export type UsuarioMinOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    created_at?: SortOrder
  }

  export type UsuarioSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type UsuarioScalarRelationFilter = {
    is?: UsuarioWhereInput
    isNot?: UsuarioWhereInput
  }

  export type ApunteListRelationFilter = {
    every?: ApunteWhereInput
    some?: ApunteWhereInput
    none?: ApunteWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type ApunteOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AudioCountOrderByAggregateInput = {
    id?: SortOrder
    usuario_id?: SortOrder
    titulo?: SortOrder
    duracion?: SortOrder
    audio_url?: SortOrder
    creado?: SortOrder
  }

  export type AudioAvgOrderByAggregateInput = {
    usuario_id?: SortOrder
    duracion?: SortOrder
  }

  export type AudioMaxOrderByAggregateInput = {
    id?: SortOrder
    usuario_id?: SortOrder
    titulo?: SortOrder
    duracion?: SortOrder
    audio_url?: SortOrder
    creado?: SortOrder
  }

  export type AudioMinOrderByAggregateInput = {
    id?: SortOrder
    usuario_id?: SortOrder
    titulo?: SortOrder
    duracion?: SortOrder
    audio_url?: SortOrder
    creado?: SortOrder
  }

  export type AudioSumOrderByAggregateInput = {
    usuario_id?: SortOrder
    duracion?: SortOrder
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type AudioScalarRelationFilter = {
    is?: AudioWhereInput
    isNot?: AudioWhereInput
  }

  export type CanvasListRelationFilter = {
    every?: CanvasWhereInput
    some?: CanvasWhereInput
    none?: CanvasWhereInput
  }

  export type CanvasOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ApunteCountOrderByAggregateInput = {
    id?: SortOrder
    audio_id?: SortOrder
    timestamp_seconds?: SortOrder
    titulo?: SortOrder
    contenido?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type ApunteAvgOrderByAggregateInput = {
    timestamp_seconds?: SortOrder
  }

  export type ApunteMaxOrderByAggregateInput = {
    id?: SortOrder
    audio_id?: SortOrder
    timestamp_seconds?: SortOrder
    titulo?: SortOrder
    contenido?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type ApunteMinOrderByAggregateInput = {
    id?: SortOrder
    audio_id?: SortOrder
    timestamp_seconds?: SortOrder
    titulo?: SortOrder
    contenido?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type ApunteSumOrderByAggregateInput = {
    timestamp_seconds?: SortOrder
  }
  export type JsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonFilterBase<$PrismaModel>>, 'path'>>

  export type JsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type ApunteScalarRelationFilter = {
    is?: ApunteWhereInput
    isNot?: ApunteWhereInput
  }

  export type CanvasImgListRelationFilter = {
    every?: CanvasImgWhereInput
    some?: CanvasImgWhereInput
    none?: CanvasImgWhereInput
  }

  export type CanvasImgOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CanvasCountOrderByAggregateInput = {
    id?: SortOrder
    apunte_id?: SortOrder
    canvas_json?: SortOrder
    width?: SortOrder
    height?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type CanvasAvgOrderByAggregateInput = {
    width?: SortOrder
    height?: SortOrder
  }

  export type CanvasMaxOrderByAggregateInput = {
    id?: SortOrder
    apunte_id?: SortOrder
    width?: SortOrder
    height?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type CanvasMinOrderByAggregateInput = {
    id?: SortOrder
    apunte_id?: SortOrder
    width?: SortOrder
    height?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type CanvasSumOrderByAggregateInput = {
    width?: SortOrder
    height?: SortOrder
  }
  export type JsonWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedJsonFilter<$PrismaModel>
    _max?: NestedJsonFilter<$PrismaModel>
  }

  export type CanvasScalarRelationFilter = {
    is?: CanvasWhereInput
    isNot?: CanvasWhereInput
  }

  export type CanvasImgCountOrderByAggregateInput = {
    id?: SortOrder
    canvas_id?: SortOrder
    image_url?: SortOrder
    created_at?: SortOrder
  }

  export type CanvasImgMaxOrderByAggregateInput = {
    id?: SortOrder
    canvas_id?: SortOrder
    image_url?: SortOrder
    created_at?: SortOrder
  }

  export type CanvasImgMinOrderByAggregateInput = {
    id?: SortOrder
    canvas_id?: SortOrder
    image_url?: SortOrder
    created_at?: SortOrder
  }

  export type AudioCreateNestedManyWithoutUsuarioInput = {
    create?: XOR<AudioCreateWithoutUsuarioInput, AudioUncheckedCreateWithoutUsuarioInput> | AudioCreateWithoutUsuarioInput[] | AudioUncheckedCreateWithoutUsuarioInput[]
    connectOrCreate?: AudioCreateOrConnectWithoutUsuarioInput | AudioCreateOrConnectWithoutUsuarioInput[]
    createMany?: AudioCreateManyUsuarioInputEnvelope
    connect?: AudioWhereUniqueInput | AudioWhereUniqueInput[]
  }

  export type AudioUncheckedCreateNestedManyWithoutUsuarioInput = {
    create?: XOR<AudioCreateWithoutUsuarioInput, AudioUncheckedCreateWithoutUsuarioInput> | AudioCreateWithoutUsuarioInput[] | AudioUncheckedCreateWithoutUsuarioInput[]
    connectOrCreate?: AudioCreateOrConnectWithoutUsuarioInput | AudioCreateOrConnectWithoutUsuarioInput[]
    createMany?: AudioCreateManyUsuarioInputEnvelope
    connect?: AudioWhereUniqueInput | AudioWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type AudioUpdateManyWithoutUsuarioNestedInput = {
    create?: XOR<AudioCreateWithoutUsuarioInput, AudioUncheckedCreateWithoutUsuarioInput> | AudioCreateWithoutUsuarioInput[] | AudioUncheckedCreateWithoutUsuarioInput[]
    connectOrCreate?: AudioCreateOrConnectWithoutUsuarioInput | AudioCreateOrConnectWithoutUsuarioInput[]
    upsert?: AudioUpsertWithWhereUniqueWithoutUsuarioInput | AudioUpsertWithWhereUniqueWithoutUsuarioInput[]
    createMany?: AudioCreateManyUsuarioInputEnvelope
    set?: AudioWhereUniqueInput | AudioWhereUniqueInput[]
    disconnect?: AudioWhereUniqueInput | AudioWhereUniqueInput[]
    delete?: AudioWhereUniqueInput | AudioWhereUniqueInput[]
    connect?: AudioWhereUniqueInput | AudioWhereUniqueInput[]
    update?: AudioUpdateWithWhereUniqueWithoutUsuarioInput | AudioUpdateWithWhereUniqueWithoutUsuarioInput[]
    updateMany?: AudioUpdateManyWithWhereWithoutUsuarioInput | AudioUpdateManyWithWhereWithoutUsuarioInput[]
    deleteMany?: AudioScalarWhereInput | AudioScalarWhereInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type AudioUncheckedUpdateManyWithoutUsuarioNestedInput = {
    create?: XOR<AudioCreateWithoutUsuarioInput, AudioUncheckedCreateWithoutUsuarioInput> | AudioCreateWithoutUsuarioInput[] | AudioUncheckedCreateWithoutUsuarioInput[]
    connectOrCreate?: AudioCreateOrConnectWithoutUsuarioInput | AudioCreateOrConnectWithoutUsuarioInput[]
    upsert?: AudioUpsertWithWhereUniqueWithoutUsuarioInput | AudioUpsertWithWhereUniqueWithoutUsuarioInput[]
    createMany?: AudioCreateManyUsuarioInputEnvelope
    set?: AudioWhereUniqueInput | AudioWhereUniqueInput[]
    disconnect?: AudioWhereUniqueInput | AudioWhereUniqueInput[]
    delete?: AudioWhereUniqueInput | AudioWhereUniqueInput[]
    connect?: AudioWhereUniqueInput | AudioWhereUniqueInput[]
    update?: AudioUpdateWithWhereUniqueWithoutUsuarioInput | AudioUpdateWithWhereUniqueWithoutUsuarioInput[]
    updateMany?: AudioUpdateManyWithWhereWithoutUsuarioInput | AudioUpdateManyWithWhereWithoutUsuarioInput[]
    deleteMany?: AudioScalarWhereInput | AudioScalarWhereInput[]
  }

  export type UsuarioCreateNestedOneWithoutAudiosInput = {
    create?: XOR<UsuarioCreateWithoutAudiosInput, UsuarioUncheckedCreateWithoutAudiosInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutAudiosInput
    connect?: UsuarioWhereUniqueInput
  }

  export type ApunteCreateNestedManyWithoutAudioInput = {
    create?: XOR<ApunteCreateWithoutAudioInput, ApunteUncheckedCreateWithoutAudioInput> | ApunteCreateWithoutAudioInput[] | ApunteUncheckedCreateWithoutAudioInput[]
    connectOrCreate?: ApunteCreateOrConnectWithoutAudioInput | ApunteCreateOrConnectWithoutAudioInput[]
    createMany?: ApunteCreateManyAudioInputEnvelope
    connect?: ApunteWhereUniqueInput | ApunteWhereUniqueInput[]
  }

  export type ApunteUncheckedCreateNestedManyWithoutAudioInput = {
    create?: XOR<ApunteCreateWithoutAudioInput, ApunteUncheckedCreateWithoutAudioInput> | ApunteCreateWithoutAudioInput[] | ApunteUncheckedCreateWithoutAudioInput[]
    connectOrCreate?: ApunteCreateOrConnectWithoutAudioInput | ApunteCreateOrConnectWithoutAudioInput[]
    createMany?: ApunteCreateManyAudioInputEnvelope
    connect?: ApunteWhereUniqueInput | ApunteWhereUniqueInput[]
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type UsuarioUpdateOneRequiredWithoutAudiosNestedInput = {
    create?: XOR<UsuarioCreateWithoutAudiosInput, UsuarioUncheckedCreateWithoutAudiosInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutAudiosInput
    upsert?: UsuarioUpsertWithoutAudiosInput
    connect?: UsuarioWhereUniqueInput
    update?: XOR<XOR<UsuarioUpdateToOneWithWhereWithoutAudiosInput, UsuarioUpdateWithoutAudiosInput>, UsuarioUncheckedUpdateWithoutAudiosInput>
  }

  export type ApunteUpdateManyWithoutAudioNestedInput = {
    create?: XOR<ApunteCreateWithoutAudioInput, ApunteUncheckedCreateWithoutAudioInput> | ApunteCreateWithoutAudioInput[] | ApunteUncheckedCreateWithoutAudioInput[]
    connectOrCreate?: ApunteCreateOrConnectWithoutAudioInput | ApunteCreateOrConnectWithoutAudioInput[]
    upsert?: ApunteUpsertWithWhereUniqueWithoutAudioInput | ApunteUpsertWithWhereUniqueWithoutAudioInput[]
    createMany?: ApunteCreateManyAudioInputEnvelope
    set?: ApunteWhereUniqueInput | ApunteWhereUniqueInput[]
    disconnect?: ApunteWhereUniqueInput | ApunteWhereUniqueInput[]
    delete?: ApunteWhereUniqueInput | ApunteWhereUniqueInput[]
    connect?: ApunteWhereUniqueInput | ApunteWhereUniqueInput[]
    update?: ApunteUpdateWithWhereUniqueWithoutAudioInput | ApunteUpdateWithWhereUniqueWithoutAudioInput[]
    updateMany?: ApunteUpdateManyWithWhereWithoutAudioInput | ApunteUpdateManyWithWhereWithoutAudioInput[]
    deleteMany?: ApunteScalarWhereInput | ApunteScalarWhereInput[]
  }

  export type ApunteUncheckedUpdateManyWithoutAudioNestedInput = {
    create?: XOR<ApunteCreateWithoutAudioInput, ApunteUncheckedCreateWithoutAudioInput> | ApunteCreateWithoutAudioInput[] | ApunteUncheckedCreateWithoutAudioInput[]
    connectOrCreate?: ApunteCreateOrConnectWithoutAudioInput | ApunteCreateOrConnectWithoutAudioInput[]
    upsert?: ApunteUpsertWithWhereUniqueWithoutAudioInput | ApunteUpsertWithWhereUniqueWithoutAudioInput[]
    createMany?: ApunteCreateManyAudioInputEnvelope
    set?: ApunteWhereUniqueInput | ApunteWhereUniqueInput[]
    disconnect?: ApunteWhereUniqueInput | ApunteWhereUniqueInput[]
    delete?: ApunteWhereUniqueInput | ApunteWhereUniqueInput[]
    connect?: ApunteWhereUniqueInput | ApunteWhereUniqueInput[]
    update?: ApunteUpdateWithWhereUniqueWithoutAudioInput | ApunteUpdateWithWhereUniqueWithoutAudioInput[]
    updateMany?: ApunteUpdateManyWithWhereWithoutAudioInput | ApunteUpdateManyWithWhereWithoutAudioInput[]
    deleteMany?: ApunteScalarWhereInput | ApunteScalarWhereInput[]
  }

  export type AudioCreateNestedOneWithoutApuntesInput = {
    create?: XOR<AudioCreateWithoutApuntesInput, AudioUncheckedCreateWithoutApuntesInput>
    connectOrCreate?: AudioCreateOrConnectWithoutApuntesInput
    connect?: AudioWhereUniqueInput
  }

  export type CanvasCreateNestedManyWithoutApunteInput = {
    create?: XOR<CanvasCreateWithoutApunteInput, CanvasUncheckedCreateWithoutApunteInput> | CanvasCreateWithoutApunteInput[] | CanvasUncheckedCreateWithoutApunteInput[]
    connectOrCreate?: CanvasCreateOrConnectWithoutApunteInput | CanvasCreateOrConnectWithoutApunteInput[]
    createMany?: CanvasCreateManyApunteInputEnvelope
    connect?: CanvasWhereUniqueInput | CanvasWhereUniqueInput[]
  }

  export type CanvasUncheckedCreateNestedManyWithoutApunteInput = {
    create?: XOR<CanvasCreateWithoutApunteInput, CanvasUncheckedCreateWithoutApunteInput> | CanvasCreateWithoutApunteInput[] | CanvasUncheckedCreateWithoutApunteInput[]
    connectOrCreate?: CanvasCreateOrConnectWithoutApunteInput | CanvasCreateOrConnectWithoutApunteInput[]
    createMany?: CanvasCreateManyApunteInputEnvelope
    connect?: CanvasWhereUniqueInput | CanvasWhereUniqueInput[]
  }

  export type AudioUpdateOneRequiredWithoutApuntesNestedInput = {
    create?: XOR<AudioCreateWithoutApuntesInput, AudioUncheckedCreateWithoutApuntesInput>
    connectOrCreate?: AudioCreateOrConnectWithoutApuntesInput
    upsert?: AudioUpsertWithoutApuntesInput
    connect?: AudioWhereUniqueInput
    update?: XOR<XOR<AudioUpdateToOneWithWhereWithoutApuntesInput, AudioUpdateWithoutApuntesInput>, AudioUncheckedUpdateWithoutApuntesInput>
  }

  export type CanvasUpdateManyWithoutApunteNestedInput = {
    create?: XOR<CanvasCreateWithoutApunteInput, CanvasUncheckedCreateWithoutApunteInput> | CanvasCreateWithoutApunteInput[] | CanvasUncheckedCreateWithoutApunteInput[]
    connectOrCreate?: CanvasCreateOrConnectWithoutApunteInput | CanvasCreateOrConnectWithoutApunteInput[]
    upsert?: CanvasUpsertWithWhereUniqueWithoutApunteInput | CanvasUpsertWithWhereUniqueWithoutApunteInput[]
    createMany?: CanvasCreateManyApunteInputEnvelope
    set?: CanvasWhereUniqueInput | CanvasWhereUniqueInput[]
    disconnect?: CanvasWhereUniqueInput | CanvasWhereUniqueInput[]
    delete?: CanvasWhereUniqueInput | CanvasWhereUniqueInput[]
    connect?: CanvasWhereUniqueInput | CanvasWhereUniqueInput[]
    update?: CanvasUpdateWithWhereUniqueWithoutApunteInput | CanvasUpdateWithWhereUniqueWithoutApunteInput[]
    updateMany?: CanvasUpdateManyWithWhereWithoutApunteInput | CanvasUpdateManyWithWhereWithoutApunteInput[]
    deleteMany?: CanvasScalarWhereInput | CanvasScalarWhereInput[]
  }

  export type CanvasUncheckedUpdateManyWithoutApunteNestedInput = {
    create?: XOR<CanvasCreateWithoutApunteInput, CanvasUncheckedCreateWithoutApunteInput> | CanvasCreateWithoutApunteInput[] | CanvasUncheckedCreateWithoutApunteInput[]
    connectOrCreate?: CanvasCreateOrConnectWithoutApunteInput | CanvasCreateOrConnectWithoutApunteInput[]
    upsert?: CanvasUpsertWithWhereUniqueWithoutApunteInput | CanvasUpsertWithWhereUniqueWithoutApunteInput[]
    createMany?: CanvasCreateManyApunteInputEnvelope
    set?: CanvasWhereUniqueInput | CanvasWhereUniqueInput[]
    disconnect?: CanvasWhereUniqueInput | CanvasWhereUniqueInput[]
    delete?: CanvasWhereUniqueInput | CanvasWhereUniqueInput[]
    connect?: CanvasWhereUniqueInput | CanvasWhereUniqueInput[]
    update?: CanvasUpdateWithWhereUniqueWithoutApunteInput | CanvasUpdateWithWhereUniqueWithoutApunteInput[]
    updateMany?: CanvasUpdateManyWithWhereWithoutApunteInput | CanvasUpdateManyWithWhereWithoutApunteInput[]
    deleteMany?: CanvasScalarWhereInput | CanvasScalarWhereInput[]
  }

  export type ApunteCreateNestedOneWithoutCanvasInput = {
    create?: XOR<ApunteCreateWithoutCanvasInput, ApunteUncheckedCreateWithoutCanvasInput>
    connectOrCreate?: ApunteCreateOrConnectWithoutCanvasInput
    connect?: ApunteWhereUniqueInput
  }

  export type CanvasImgCreateNestedManyWithoutCanvasInput = {
    create?: XOR<CanvasImgCreateWithoutCanvasInput, CanvasImgUncheckedCreateWithoutCanvasInput> | CanvasImgCreateWithoutCanvasInput[] | CanvasImgUncheckedCreateWithoutCanvasInput[]
    connectOrCreate?: CanvasImgCreateOrConnectWithoutCanvasInput | CanvasImgCreateOrConnectWithoutCanvasInput[]
    createMany?: CanvasImgCreateManyCanvasInputEnvelope
    connect?: CanvasImgWhereUniqueInput | CanvasImgWhereUniqueInput[]
  }

  export type CanvasImgUncheckedCreateNestedManyWithoutCanvasInput = {
    create?: XOR<CanvasImgCreateWithoutCanvasInput, CanvasImgUncheckedCreateWithoutCanvasInput> | CanvasImgCreateWithoutCanvasInput[] | CanvasImgUncheckedCreateWithoutCanvasInput[]
    connectOrCreate?: CanvasImgCreateOrConnectWithoutCanvasInput | CanvasImgCreateOrConnectWithoutCanvasInput[]
    createMany?: CanvasImgCreateManyCanvasInputEnvelope
    connect?: CanvasImgWhereUniqueInput | CanvasImgWhereUniqueInput[]
  }

  export type ApunteUpdateOneRequiredWithoutCanvasNestedInput = {
    create?: XOR<ApunteCreateWithoutCanvasInput, ApunteUncheckedCreateWithoutCanvasInput>
    connectOrCreate?: ApunteCreateOrConnectWithoutCanvasInput
    upsert?: ApunteUpsertWithoutCanvasInput
    connect?: ApunteWhereUniqueInput
    update?: XOR<XOR<ApunteUpdateToOneWithWhereWithoutCanvasInput, ApunteUpdateWithoutCanvasInput>, ApunteUncheckedUpdateWithoutCanvasInput>
  }

  export type CanvasImgUpdateManyWithoutCanvasNestedInput = {
    create?: XOR<CanvasImgCreateWithoutCanvasInput, CanvasImgUncheckedCreateWithoutCanvasInput> | CanvasImgCreateWithoutCanvasInput[] | CanvasImgUncheckedCreateWithoutCanvasInput[]
    connectOrCreate?: CanvasImgCreateOrConnectWithoutCanvasInput | CanvasImgCreateOrConnectWithoutCanvasInput[]
    upsert?: CanvasImgUpsertWithWhereUniqueWithoutCanvasInput | CanvasImgUpsertWithWhereUniqueWithoutCanvasInput[]
    createMany?: CanvasImgCreateManyCanvasInputEnvelope
    set?: CanvasImgWhereUniqueInput | CanvasImgWhereUniqueInput[]
    disconnect?: CanvasImgWhereUniqueInput | CanvasImgWhereUniqueInput[]
    delete?: CanvasImgWhereUniqueInput | CanvasImgWhereUniqueInput[]
    connect?: CanvasImgWhereUniqueInput | CanvasImgWhereUniqueInput[]
    update?: CanvasImgUpdateWithWhereUniqueWithoutCanvasInput | CanvasImgUpdateWithWhereUniqueWithoutCanvasInput[]
    updateMany?: CanvasImgUpdateManyWithWhereWithoutCanvasInput | CanvasImgUpdateManyWithWhereWithoutCanvasInput[]
    deleteMany?: CanvasImgScalarWhereInput | CanvasImgScalarWhereInput[]
  }

  export type CanvasImgUncheckedUpdateManyWithoutCanvasNestedInput = {
    create?: XOR<CanvasImgCreateWithoutCanvasInput, CanvasImgUncheckedCreateWithoutCanvasInput> | CanvasImgCreateWithoutCanvasInput[] | CanvasImgUncheckedCreateWithoutCanvasInput[]
    connectOrCreate?: CanvasImgCreateOrConnectWithoutCanvasInput | CanvasImgCreateOrConnectWithoutCanvasInput[]
    upsert?: CanvasImgUpsertWithWhereUniqueWithoutCanvasInput | CanvasImgUpsertWithWhereUniqueWithoutCanvasInput[]
    createMany?: CanvasImgCreateManyCanvasInputEnvelope
    set?: CanvasImgWhereUniqueInput | CanvasImgWhereUniqueInput[]
    disconnect?: CanvasImgWhereUniqueInput | CanvasImgWhereUniqueInput[]
    delete?: CanvasImgWhereUniqueInput | CanvasImgWhereUniqueInput[]
    connect?: CanvasImgWhereUniqueInput | CanvasImgWhereUniqueInput[]
    update?: CanvasImgUpdateWithWhereUniqueWithoutCanvasInput | CanvasImgUpdateWithWhereUniqueWithoutCanvasInput[]
    updateMany?: CanvasImgUpdateManyWithWhereWithoutCanvasInput | CanvasImgUpdateManyWithWhereWithoutCanvasInput[]
    deleteMany?: CanvasImgScalarWhereInput | CanvasImgScalarWhereInput[]
  }

  export type CanvasCreateNestedOneWithoutImagenesInput = {
    create?: XOR<CanvasCreateWithoutImagenesInput, CanvasUncheckedCreateWithoutImagenesInput>
    connectOrCreate?: CanvasCreateOrConnectWithoutImagenesInput
    connect?: CanvasWhereUniqueInput
  }

  export type CanvasUpdateOneRequiredWithoutImagenesNestedInput = {
    create?: XOR<CanvasCreateWithoutImagenesInput, CanvasUncheckedCreateWithoutImagenesInput>
    connectOrCreate?: CanvasCreateOrConnectWithoutImagenesInput
    upsert?: CanvasUpsertWithoutImagenesInput
    connect?: CanvasWhereUniqueInput
    update?: XOR<XOR<CanvasUpdateToOneWithWhereWithoutImagenesInput, CanvasUpdateWithoutImagenesInput>, CanvasUncheckedUpdateWithoutImagenesInput>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }
  export type NestedJsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type AudioCreateWithoutUsuarioInput = {
    id?: string
    titulo?: string | null
    duracion: number
    audio_url: string
    creado?: Date | string
    apuntes?: ApunteCreateNestedManyWithoutAudioInput
  }

  export type AudioUncheckedCreateWithoutUsuarioInput = {
    id?: string
    titulo?: string | null
    duracion: number
    audio_url: string
    creado?: Date | string
    apuntes?: ApunteUncheckedCreateNestedManyWithoutAudioInput
  }

  export type AudioCreateOrConnectWithoutUsuarioInput = {
    where: AudioWhereUniqueInput
    create: XOR<AudioCreateWithoutUsuarioInput, AudioUncheckedCreateWithoutUsuarioInput>
  }

  export type AudioCreateManyUsuarioInputEnvelope = {
    data: AudioCreateManyUsuarioInput | AudioCreateManyUsuarioInput[]
    skipDuplicates?: boolean
  }

  export type AudioUpsertWithWhereUniqueWithoutUsuarioInput = {
    where: AudioWhereUniqueInput
    update: XOR<AudioUpdateWithoutUsuarioInput, AudioUncheckedUpdateWithoutUsuarioInput>
    create: XOR<AudioCreateWithoutUsuarioInput, AudioUncheckedCreateWithoutUsuarioInput>
  }

  export type AudioUpdateWithWhereUniqueWithoutUsuarioInput = {
    where: AudioWhereUniqueInput
    data: XOR<AudioUpdateWithoutUsuarioInput, AudioUncheckedUpdateWithoutUsuarioInput>
  }

  export type AudioUpdateManyWithWhereWithoutUsuarioInput = {
    where: AudioScalarWhereInput
    data: XOR<AudioUpdateManyMutationInput, AudioUncheckedUpdateManyWithoutUsuarioInput>
  }

  export type AudioScalarWhereInput = {
    AND?: AudioScalarWhereInput | AudioScalarWhereInput[]
    OR?: AudioScalarWhereInput[]
    NOT?: AudioScalarWhereInput | AudioScalarWhereInput[]
    id?: StringFilter<"Audio"> | string
    usuario_id?: IntFilter<"Audio"> | number
    titulo?: StringNullableFilter<"Audio"> | string | null
    duracion?: IntFilter<"Audio"> | number
    audio_url?: StringFilter<"Audio"> | string
    creado?: DateTimeFilter<"Audio"> | Date | string
  }

  export type UsuarioCreateWithoutAudiosInput = {
    email: string
    created_at?: Date | string
  }

  export type UsuarioUncheckedCreateWithoutAudiosInput = {
    id?: number
    email: string
    created_at?: Date | string
  }

  export type UsuarioCreateOrConnectWithoutAudiosInput = {
    where: UsuarioWhereUniqueInput
    create: XOR<UsuarioCreateWithoutAudiosInput, UsuarioUncheckedCreateWithoutAudiosInput>
  }

  export type ApunteCreateWithoutAudioInput = {
    id?: string
    timestamp_seconds: number
    titulo?: string | null
    contenido?: string | null
    created_at?: Date | string
    updated_at?: Date | string
    canvas?: CanvasCreateNestedManyWithoutApunteInput
  }

  export type ApunteUncheckedCreateWithoutAudioInput = {
    id?: string
    timestamp_seconds: number
    titulo?: string | null
    contenido?: string | null
    created_at?: Date | string
    updated_at?: Date | string
    canvas?: CanvasUncheckedCreateNestedManyWithoutApunteInput
  }

  export type ApunteCreateOrConnectWithoutAudioInput = {
    where: ApunteWhereUniqueInput
    create: XOR<ApunteCreateWithoutAudioInput, ApunteUncheckedCreateWithoutAudioInput>
  }

  export type ApunteCreateManyAudioInputEnvelope = {
    data: ApunteCreateManyAudioInput | ApunteCreateManyAudioInput[]
    skipDuplicates?: boolean
  }

  export type UsuarioUpsertWithoutAudiosInput = {
    update: XOR<UsuarioUpdateWithoutAudiosInput, UsuarioUncheckedUpdateWithoutAudiosInput>
    create: XOR<UsuarioCreateWithoutAudiosInput, UsuarioUncheckedCreateWithoutAudiosInput>
    where?: UsuarioWhereInput
  }

  export type UsuarioUpdateToOneWithWhereWithoutAudiosInput = {
    where?: UsuarioWhereInput
    data: XOR<UsuarioUpdateWithoutAudiosInput, UsuarioUncheckedUpdateWithoutAudiosInput>
  }

  export type UsuarioUpdateWithoutAudiosInput = {
    email?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UsuarioUncheckedUpdateWithoutAudiosInput = {
    id?: IntFieldUpdateOperationsInput | number
    email?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ApunteUpsertWithWhereUniqueWithoutAudioInput = {
    where: ApunteWhereUniqueInput
    update: XOR<ApunteUpdateWithoutAudioInput, ApunteUncheckedUpdateWithoutAudioInput>
    create: XOR<ApunteCreateWithoutAudioInput, ApunteUncheckedCreateWithoutAudioInput>
  }

  export type ApunteUpdateWithWhereUniqueWithoutAudioInput = {
    where: ApunteWhereUniqueInput
    data: XOR<ApunteUpdateWithoutAudioInput, ApunteUncheckedUpdateWithoutAudioInput>
  }

  export type ApunteUpdateManyWithWhereWithoutAudioInput = {
    where: ApunteScalarWhereInput
    data: XOR<ApunteUpdateManyMutationInput, ApunteUncheckedUpdateManyWithoutAudioInput>
  }

  export type ApunteScalarWhereInput = {
    AND?: ApunteScalarWhereInput | ApunteScalarWhereInput[]
    OR?: ApunteScalarWhereInput[]
    NOT?: ApunteScalarWhereInput | ApunteScalarWhereInput[]
    id?: StringFilter<"Apunte"> | string
    audio_id?: StringFilter<"Apunte"> | string
    timestamp_seconds?: IntFilter<"Apunte"> | number
    titulo?: StringNullableFilter<"Apunte"> | string | null
    contenido?: StringNullableFilter<"Apunte"> | string | null
    created_at?: DateTimeFilter<"Apunte"> | Date | string
    updated_at?: DateTimeFilter<"Apunte"> | Date | string
  }

  export type AudioCreateWithoutApuntesInput = {
    id?: string
    titulo?: string | null
    duracion: number
    audio_url: string
    creado?: Date | string
    usuario: UsuarioCreateNestedOneWithoutAudiosInput
  }

  export type AudioUncheckedCreateWithoutApuntesInput = {
    id?: string
    usuario_id: number
    titulo?: string | null
    duracion: number
    audio_url: string
    creado?: Date | string
  }

  export type AudioCreateOrConnectWithoutApuntesInput = {
    where: AudioWhereUniqueInput
    create: XOR<AudioCreateWithoutApuntesInput, AudioUncheckedCreateWithoutApuntesInput>
  }

  export type CanvasCreateWithoutApunteInput = {
    id?: string
    canvas_json: JsonNullValueInput | InputJsonValue
    width: number
    height: number
    created_at?: Date | string
    updated_at?: Date | string
    imagenes?: CanvasImgCreateNestedManyWithoutCanvasInput
  }

  export type CanvasUncheckedCreateWithoutApunteInput = {
    id?: string
    canvas_json: JsonNullValueInput | InputJsonValue
    width: number
    height: number
    created_at?: Date | string
    updated_at?: Date | string
    imagenes?: CanvasImgUncheckedCreateNestedManyWithoutCanvasInput
  }

  export type CanvasCreateOrConnectWithoutApunteInput = {
    where: CanvasWhereUniqueInput
    create: XOR<CanvasCreateWithoutApunteInput, CanvasUncheckedCreateWithoutApunteInput>
  }

  export type CanvasCreateManyApunteInputEnvelope = {
    data: CanvasCreateManyApunteInput | CanvasCreateManyApunteInput[]
    skipDuplicates?: boolean
  }

  export type AudioUpsertWithoutApuntesInput = {
    update: XOR<AudioUpdateWithoutApuntesInput, AudioUncheckedUpdateWithoutApuntesInput>
    create: XOR<AudioCreateWithoutApuntesInput, AudioUncheckedCreateWithoutApuntesInput>
    where?: AudioWhereInput
  }

  export type AudioUpdateToOneWithWhereWithoutApuntesInput = {
    where?: AudioWhereInput
    data: XOR<AudioUpdateWithoutApuntesInput, AudioUncheckedUpdateWithoutApuntesInput>
  }

  export type AudioUpdateWithoutApuntesInput = {
    id?: StringFieldUpdateOperationsInput | string
    titulo?: NullableStringFieldUpdateOperationsInput | string | null
    duracion?: IntFieldUpdateOperationsInput | number
    audio_url?: StringFieldUpdateOperationsInput | string
    creado?: DateTimeFieldUpdateOperationsInput | Date | string
    usuario?: UsuarioUpdateOneRequiredWithoutAudiosNestedInput
  }

  export type AudioUncheckedUpdateWithoutApuntesInput = {
    id?: StringFieldUpdateOperationsInput | string
    usuario_id?: IntFieldUpdateOperationsInput | number
    titulo?: NullableStringFieldUpdateOperationsInput | string | null
    duracion?: IntFieldUpdateOperationsInput | number
    audio_url?: StringFieldUpdateOperationsInput | string
    creado?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CanvasUpsertWithWhereUniqueWithoutApunteInput = {
    where: CanvasWhereUniqueInput
    update: XOR<CanvasUpdateWithoutApunteInput, CanvasUncheckedUpdateWithoutApunteInput>
    create: XOR<CanvasCreateWithoutApunteInput, CanvasUncheckedCreateWithoutApunteInput>
  }

  export type CanvasUpdateWithWhereUniqueWithoutApunteInput = {
    where: CanvasWhereUniqueInput
    data: XOR<CanvasUpdateWithoutApunteInput, CanvasUncheckedUpdateWithoutApunteInput>
  }

  export type CanvasUpdateManyWithWhereWithoutApunteInput = {
    where: CanvasScalarWhereInput
    data: XOR<CanvasUpdateManyMutationInput, CanvasUncheckedUpdateManyWithoutApunteInput>
  }

  export type CanvasScalarWhereInput = {
    AND?: CanvasScalarWhereInput | CanvasScalarWhereInput[]
    OR?: CanvasScalarWhereInput[]
    NOT?: CanvasScalarWhereInput | CanvasScalarWhereInput[]
    id?: StringFilter<"Canvas"> | string
    apunte_id?: StringFilter<"Canvas"> | string
    canvas_json?: JsonFilter<"Canvas">
    width?: IntFilter<"Canvas"> | number
    height?: IntFilter<"Canvas"> | number
    created_at?: DateTimeFilter<"Canvas"> | Date | string
    updated_at?: DateTimeFilter<"Canvas"> | Date | string
  }

  export type ApunteCreateWithoutCanvasInput = {
    id?: string
    timestamp_seconds: number
    titulo?: string | null
    contenido?: string | null
    created_at?: Date | string
    updated_at?: Date | string
    audio: AudioCreateNestedOneWithoutApuntesInput
  }

  export type ApunteUncheckedCreateWithoutCanvasInput = {
    id?: string
    audio_id: string
    timestamp_seconds: number
    titulo?: string | null
    contenido?: string | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type ApunteCreateOrConnectWithoutCanvasInput = {
    where: ApunteWhereUniqueInput
    create: XOR<ApunteCreateWithoutCanvasInput, ApunteUncheckedCreateWithoutCanvasInput>
  }

  export type CanvasImgCreateWithoutCanvasInput = {
    id?: string
    image_url: string
    created_at?: Date | string
  }

  export type CanvasImgUncheckedCreateWithoutCanvasInput = {
    id?: string
    image_url: string
    created_at?: Date | string
  }

  export type CanvasImgCreateOrConnectWithoutCanvasInput = {
    where: CanvasImgWhereUniqueInput
    create: XOR<CanvasImgCreateWithoutCanvasInput, CanvasImgUncheckedCreateWithoutCanvasInput>
  }

  export type CanvasImgCreateManyCanvasInputEnvelope = {
    data: CanvasImgCreateManyCanvasInput | CanvasImgCreateManyCanvasInput[]
    skipDuplicates?: boolean
  }

  export type ApunteUpsertWithoutCanvasInput = {
    update: XOR<ApunteUpdateWithoutCanvasInput, ApunteUncheckedUpdateWithoutCanvasInput>
    create: XOR<ApunteCreateWithoutCanvasInput, ApunteUncheckedCreateWithoutCanvasInput>
    where?: ApunteWhereInput
  }

  export type ApunteUpdateToOneWithWhereWithoutCanvasInput = {
    where?: ApunteWhereInput
    data: XOR<ApunteUpdateWithoutCanvasInput, ApunteUncheckedUpdateWithoutCanvasInput>
  }

  export type ApunteUpdateWithoutCanvasInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp_seconds?: IntFieldUpdateOperationsInput | number
    titulo?: NullableStringFieldUpdateOperationsInput | string | null
    contenido?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    audio?: AudioUpdateOneRequiredWithoutApuntesNestedInput
  }

  export type ApunteUncheckedUpdateWithoutCanvasInput = {
    id?: StringFieldUpdateOperationsInput | string
    audio_id?: StringFieldUpdateOperationsInput | string
    timestamp_seconds?: IntFieldUpdateOperationsInput | number
    titulo?: NullableStringFieldUpdateOperationsInput | string | null
    contenido?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CanvasImgUpsertWithWhereUniqueWithoutCanvasInput = {
    where: CanvasImgWhereUniqueInput
    update: XOR<CanvasImgUpdateWithoutCanvasInput, CanvasImgUncheckedUpdateWithoutCanvasInput>
    create: XOR<CanvasImgCreateWithoutCanvasInput, CanvasImgUncheckedCreateWithoutCanvasInput>
  }

  export type CanvasImgUpdateWithWhereUniqueWithoutCanvasInput = {
    where: CanvasImgWhereUniqueInput
    data: XOR<CanvasImgUpdateWithoutCanvasInput, CanvasImgUncheckedUpdateWithoutCanvasInput>
  }

  export type CanvasImgUpdateManyWithWhereWithoutCanvasInput = {
    where: CanvasImgScalarWhereInput
    data: XOR<CanvasImgUpdateManyMutationInput, CanvasImgUncheckedUpdateManyWithoutCanvasInput>
  }

  export type CanvasImgScalarWhereInput = {
    AND?: CanvasImgScalarWhereInput | CanvasImgScalarWhereInput[]
    OR?: CanvasImgScalarWhereInput[]
    NOT?: CanvasImgScalarWhereInput | CanvasImgScalarWhereInput[]
    id?: StringFilter<"CanvasImg"> | string
    canvas_id?: StringFilter<"CanvasImg"> | string
    image_url?: StringFilter<"CanvasImg"> | string
    created_at?: DateTimeFilter<"CanvasImg"> | Date | string
  }

  export type CanvasCreateWithoutImagenesInput = {
    id?: string
    canvas_json: JsonNullValueInput | InputJsonValue
    width: number
    height: number
    created_at?: Date | string
    updated_at?: Date | string
    apunte: ApunteCreateNestedOneWithoutCanvasInput
  }

  export type CanvasUncheckedCreateWithoutImagenesInput = {
    id?: string
    apunte_id: string
    canvas_json: JsonNullValueInput | InputJsonValue
    width: number
    height: number
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type CanvasCreateOrConnectWithoutImagenesInput = {
    where: CanvasWhereUniqueInput
    create: XOR<CanvasCreateWithoutImagenesInput, CanvasUncheckedCreateWithoutImagenesInput>
  }

  export type CanvasUpsertWithoutImagenesInput = {
    update: XOR<CanvasUpdateWithoutImagenesInput, CanvasUncheckedUpdateWithoutImagenesInput>
    create: XOR<CanvasCreateWithoutImagenesInput, CanvasUncheckedCreateWithoutImagenesInput>
    where?: CanvasWhereInput
  }

  export type CanvasUpdateToOneWithWhereWithoutImagenesInput = {
    where?: CanvasWhereInput
    data: XOR<CanvasUpdateWithoutImagenesInput, CanvasUncheckedUpdateWithoutImagenesInput>
  }

  export type CanvasUpdateWithoutImagenesInput = {
    id?: StringFieldUpdateOperationsInput | string
    canvas_json?: JsonNullValueInput | InputJsonValue
    width?: IntFieldUpdateOperationsInput | number
    height?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    apunte?: ApunteUpdateOneRequiredWithoutCanvasNestedInput
  }

  export type CanvasUncheckedUpdateWithoutImagenesInput = {
    id?: StringFieldUpdateOperationsInput | string
    apunte_id?: StringFieldUpdateOperationsInput | string
    canvas_json?: JsonNullValueInput | InputJsonValue
    width?: IntFieldUpdateOperationsInput | number
    height?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AudioCreateManyUsuarioInput = {
    id?: string
    titulo?: string | null
    duracion: number
    audio_url: string
    creado?: Date | string
  }

  export type AudioUpdateWithoutUsuarioInput = {
    id?: StringFieldUpdateOperationsInput | string
    titulo?: NullableStringFieldUpdateOperationsInput | string | null
    duracion?: IntFieldUpdateOperationsInput | number
    audio_url?: StringFieldUpdateOperationsInput | string
    creado?: DateTimeFieldUpdateOperationsInput | Date | string
    apuntes?: ApunteUpdateManyWithoutAudioNestedInput
  }

  export type AudioUncheckedUpdateWithoutUsuarioInput = {
    id?: StringFieldUpdateOperationsInput | string
    titulo?: NullableStringFieldUpdateOperationsInput | string | null
    duracion?: IntFieldUpdateOperationsInput | number
    audio_url?: StringFieldUpdateOperationsInput | string
    creado?: DateTimeFieldUpdateOperationsInput | Date | string
    apuntes?: ApunteUncheckedUpdateManyWithoutAudioNestedInput
  }

  export type AudioUncheckedUpdateManyWithoutUsuarioInput = {
    id?: StringFieldUpdateOperationsInput | string
    titulo?: NullableStringFieldUpdateOperationsInput | string | null
    duracion?: IntFieldUpdateOperationsInput | number
    audio_url?: StringFieldUpdateOperationsInput | string
    creado?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ApunteCreateManyAudioInput = {
    id?: string
    timestamp_seconds: number
    titulo?: string | null
    contenido?: string | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type ApunteUpdateWithoutAudioInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp_seconds?: IntFieldUpdateOperationsInput | number
    titulo?: NullableStringFieldUpdateOperationsInput | string | null
    contenido?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    canvas?: CanvasUpdateManyWithoutApunteNestedInput
  }

  export type ApunteUncheckedUpdateWithoutAudioInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp_seconds?: IntFieldUpdateOperationsInput | number
    titulo?: NullableStringFieldUpdateOperationsInput | string | null
    contenido?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    canvas?: CanvasUncheckedUpdateManyWithoutApunteNestedInput
  }

  export type ApunteUncheckedUpdateManyWithoutAudioInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp_seconds?: IntFieldUpdateOperationsInput | number
    titulo?: NullableStringFieldUpdateOperationsInput | string | null
    contenido?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CanvasCreateManyApunteInput = {
    id?: string
    canvas_json: JsonNullValueInput | InputJsonValue
    width: number
    height: number
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type CanvasUpdateWithoutApunteInput = {
    id?: StringFieldUpdateOperationsInput | string
    canvas_json?: JsonNullValueInput | InputJsonValue
    width?: IntFieldUpdateOperationsInput | number
    height?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    imagenes?: CanvasImgUpdateManyWithoutCanvasNestedInput
  }

  export type CanvasUncheckedUpdateWithoutApunteInput = {
    id?: StringFieldUpdateOperationsInput | string
    canvas_json?: JsonNullValueInput | InputJsonValue
    width?: IntFieldUpdateOperationsInput | number
    height?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    imagenes?: CanvasImgUncheckedUpdateManyWithoutCanvasNestedInput
  }

  export type CanvasUncheckedUpdateManyWithoutApunteInput = {
    id?: StringFieldUpdateOperationsInput | string
    canvas_json?: JsonNullValueInput | InputJsonValue
    width?: IntFieldUpdateOperationsInput | number
    height?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CanvasImgCreateManyCanvasInput = {
    id?: string
    image_url: string
    created_at?: Date | string
  }

  export type CanvasImgUpdateWithoutCanvasInput = {
    id?: StringFieldUpdateOperationsInput | string
    image_url?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CanvasImgUncheckedUpdateWithoutCanvasInput = {
    id?: StringFieldUpdateOperationsInput | string
    image_url?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CanvasImgUncheckedUpdateManyWithoutCanvasInput = {
    id?: StringFieldUpdateOperationsInput | string
    image_url?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}
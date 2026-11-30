import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './providers/ThemeProvider';
import { CommandPaletteProvider } from './providers/CommandPaletteProvider';
const HomePage = lazy(() => import('./pages/HomePage'));
const HostedAssetRedirectPage = lazy(() => import('./pages/HostedAssetRedirectPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
import { designBookConfig, homepageConfig, openapiConfig } from '../shared/documentation-config.js';
import { contentCollections, getCollectionRoutePrefix } from '../shared/content-collections.js';
import { DEFAULT_DOCUMENT_PATH } from './lib/navigation';
import type { InitialDocsData } from './lib/content';
import type { OpenApiArtifacts } from './lib/openapiArtifacts';
import { getOpenApiRoutePrefix } from './lib/openapi';
import {
  buildCollectionLandingPath,
  buildDocsLandingPath,
  getHostedAssetRedirects,
} from '../shared/docsRouting.js';

const DocsPage = lazy(() => import('./pages/DocsPage'));
// In root mode /llms is the LLMs.txt page itself, so it gets no redirect route.
const hostedAssetRedirects = getHostedAssetRedirects(
  contentCollections.find((collection) => collection.id === 'docs')
);
const OpenApiPage = lazy(() => import('./pages/OpenApiPage'));
const DesignBookPage = lazy(() => import('./pages/DesignBookPage'));

function RouteLoadingState() {
  return (
    <div
      className="flex min-h-screen items-center justify-center"
      style={{ color: 'var(--muted-color)' }}
    >
      Loading documentation…
    </div>
  );
}

export default function App({
  initialDocs,
  initialOpenApiArtifacts,
}: {
  initialDocs?: InitialDocsData;
  initialOpenApiArtifacts?: OpenApiArtifacts | null;
}) {
  return (
    <ThemeProvider>
      <CommandPaletteProvider>
        <Routes>
          {homepageConfig.enabled ? (
            <Route
              path="/"
              element={
                <Suspense fallback={<RouteLoadingState />}>
                  <HomePage />
                </Suspense>
              }
            />
          ) : (
            <Route
              path="/"
              element={<Navigate to={buildDocsLandingPath(DEFAULT_DOCUMENT_PATH)} replace />}
            />
          )}
          {contentCollections.map((collection) => {
            const defaultPath = collection.tree?.[0]?.path || DEFAULT_DOCUMENT_PATH;
            const routePrefix = getCollectionRoutePrefix(collection);
            // Root-mode collections share '/' with the homepage route above.
            if (!routePrefix) {
              return null;
            }

            return (
              <Route
                key={collection.id}
                path={routePrefix}
                element={
                  <Navigate
                    to={
                      collection.id === 'docs'
                        ? buildDocsLandingPath(defaultPath)
                        : buildCollectionLandingPath(collection, defaultPath)
                    }
                    replace
                  />
                }
              />
            );
          })}
          {openapiConfig.enabled ? (
            <Route
              path={`${getOpenApiRoutePrefix(openapiConfig)}/*`}
              element={
                <Suspense fallback={<RouteLoadingState />}>
                  <OpenApiPage initialArtifacts={initialOpenApiArtifacts} />
                </Suspense>
              }
            />
          ) : null}
          {designBookConfig.enabled ? (
            <Route
              path={designBookConfig.route || '/design'}
              element={
                <Suspense fallback={<RouteLoadingState />}>
                  <DesignBookPage />
                </Suspense>
              }
            />
          ) : null}
          {contentCollections.map((collection) => {
            const routePrefix = getCollectionRoutePrefix(collection);
            return (
              <Route
                key={`${collection.id}-content`}
                path={`${routePrefix}/*`}
                element={
                  <Suspense fallback={<RouteLoadingState />}>
                    <DocsPage collectionId={collection.id} initialDocs={initialDocs} />
                  </Suspense>
                }
              />
            );
          })}
          {hostedAssetRedirects.map(({ docPath, from }) => (
            <Route
              key={`hosted-asset-${docPath}`}
              path={from}
              element={
                <Suspense fallback={<RouteLoadingState />}>
                  <HostedAssetRedirectPage docPath={docPath} />
                </Suspense>
              }
            />
          ))}
          <Route
            path="*"
            element={
              <Suspense fallback={<RouteLoadingState />}>
                <NotFoundPage />
              </Suspense>
            }
          />
        </Routes>
      </CommandPaletteProvider>
    </ThemeProvider>
  );
}

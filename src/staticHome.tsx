import * as React from 'react';
import {Container} from './components/ui/Container';
import {firm, services} from './data/content';

// The client replaces this initial HTML with the animated application.
export function StaticHome(): React.ReactElement {
  return <main>
    <Container className="py-16">
      <p className="eyebrow">{firm.name} AI · Technology consulting</p>
      <h1 className="text-display font-semibold mt-6">{firm.headline}</h1>
      <p className="text-body-lg text-fg-muted max-w-2xl mt-8">{firm.description}</p>
      <h2 className="text-h2 font-semibold mt-16">Our services</h2>
      {services.map(service => <section key={service.name} className="mt-8">
        <h3 className="text-h3 font-semibold">{service.name}</h3>
        <p className="text-fg-muted">{service.description}</p>
      </section>)}
    </Container>
  </main>;
}

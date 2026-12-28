import { expect } from "../utils/custom-exptect";
import { test } from "../utils/fixtures";

test.describe("Individual GET endpoints", () => {
  test("GET /api/pettypes returns a list of all pet types", async ({ api }) => {
    const response = await api.path("/pettypes").getRequest(200);
    await expect(response).shouldMatchSchema("pettypes", "GET_pettypes");
    expect(response.length).shouldBeGreaterThan(0);
  });

  test("GET /api/vets returns a list of all vets", async ({ api }) => {
    const response = await api.path("/vets").getRequest(200);
    await expect(response).shouldMatchSchema("vets", "GET_vets");
    expect(response.length).shouldBeGreaterThan(0);
  });

  test("GET /api/owners returns a list of all owners", async ({ api }) => {
    const response = await api.path("/owners").getRequest(200);
    await expect(response).shouldMatchSchema("owners", "GET_owners");
    expect(response.length).shouldBeGreaterThan(0);
  });

  test("GET /api/pets returns a list of all pets", async ({ api }) => {
    const response = await api.path("/pets").getRequest(200);
    await expect(response).shouldMatchSchema("pets", "GET_pets");
    expect(response.length).shouldBeGreaterThan(0);
  });

  test("GET /api/specialties returns a list of all specialties", async ({
    api,
  }) => {
    const response = await api.path("/specialties").getRequest(200);
    await expect(response).shouldMatchSchema("specialties", "GET_specialties");
    expect(response.length).shouldBeGreaterThan(0);
  });

  test("GET /api/visits returns a list of all visits", async ({ api }) => {
    const response = await api.path("/visits").getRequest(200);
    await expect(response).shouldMatchSchema("visits", "GET_visits");
    expect(response.length).shouldBeGreaterThan(0);
  });
});

test.describe("A sequence of GET endpoints", () => {
  test("GET /api/pettypes/{petTypeId} returns a pet type by ID", async ({
    api,
  }) => {
    const petTypes = await api.path("/pettypes").getRequest(200);
    await expect(petTypes).shouldMatchSchema("pettypes", "GET_pettypes");
    expect(petTypes.length).shouldBeGreaterThan(0);

    const firstPetType = petTypes[0];
    const petTypeById = await api
      .path(`/pettypes/${firstPetType.id}`)
      .getRequest(200);
    await expect(petTypeById).shouldMatchSchema("pettypes", "GET_pettypes_id");
    expect(petTypeById).shouldEqual(firstPetType);
  });

  test("GET /api/vets/{vetId} returns a vet by ID", async ({ api }) => {
    const vets = await api.path("/vets").getRequest(200);
    await expect(vets).shouldMatchSchema("vets", "GET_vets");
    expect(vets.length).shouldBeGreaterThan(0);

    const firstVet = vets[0];
    const vetById = await api.path(`/vets/${firstVet.id}`).getRequest(200);
    await expect(vetById).shouldMatchSchema("vets", "GET_vets_id");
    expect(vetById).shouldEqual(firstVet);
  });

  test("GET /api/owners/{ownerId} returns an owner by ID", async ({ api }) => {
    const owners = await api.path("/owners").getRequest(200);
    await expect(owners).shouldMatchSchema("owners", "GET_owners");
    expect(owners.length).shouldBeGreaterThan(0);

    const firstOwner = owners[0];
    const ownerById = await api
      .path(`/owners/${firstOwner.id}`)
      .getRequest(200);
    await expect(ownerById).shouldMatchSchema("owners", "GET_owners_id");
    expect(ownerById).shouldEqual(firstOwner);
  });

  test("GET /api/pets/{petId} returns a pet by ID", async ({ api }) => {
    const pets = await api.path("/pets").getRequest(200);
    await expect(pets).shouldMatchSchema("pets", "GET_pets");
    expect(pets.length).shouldBeGreaterThan(0);

    const firstPet = pets[0];
    const petById = await api.path(`/pets/${firstPet.id}`).getRequest(200);
    await expect(petById).shouldMatchSchema("pets", "GET_pets_id");
    expect(petById).shouldEqual(firstPet);
  });

  test("GET /api/specialties/{specialtyId} returns a specialty by ID", async ({
    api,
  }) => {
    const specialties = await api.path("/specialties").getRequest(200);
    await expect(specialties).shouldMatchSchema(
      "specialties",
      "GET_specialties",
    );
    expect(specialties.length).shouldBeGreaterThan(0);

    const firstSpecialty = specialties[0];
    const specialtyById = await api
      .path(`/specialties/${firstSpecialty.id}`)
      .getRequest(200);
    await expect(specialtyById).shouldMatchSchema(
      "specialties",
      "GET_specialties_id",
    );
    expect(specialtyById).shouldEqual(firstSpecialty);
  });

  test("GET /api/visits/{visitId} returns a visit by ID", async ({ api }) => {
    const visits = await api.path("/visits").getRequest(200);
    await expect(visits).shouldMatchSchema("visits", "GET_visits");
    expect(visits.length).shouldBeGreaterThan(0);

    const firstVisit = visits[0];
    const visitById = await api
      .path(`/visits/${firstVisit.id}`)
      .getRequest(200);
    await expect(visitById).shouldMatchSchema("visits", "GET_visits_id");
    expect(visitById).shouldEqual(firstVisit);
  });
});
